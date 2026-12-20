import { handleTutorExplainWithAi } from '../../server/studentAiTutorHandler.ts';

const STREAM_JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
};

/**
 * Netlify Functions v2 streaming JSON handler for the Socratic AI Tutor (/api/ai/tutor-hint).
 * Emits leading RFC-8259 JSON whitespace heartbeat to activate Netlify's extended streaming timeout
 * (up to 60s instead of the 10s synchronous cap).
 */
export default async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Phương thức không được hỗ trợ.' }), {
      status: 405,
      headers: STREAM_JSON_HEADERS,
    });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Dữ liệu gửi lên không đúng định dạng JSON.' }),
      {
        status: 400,
        headers: STREAM_JSON_HEADERS,
      },
    );
  }

  const forwardedFor = req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for') || '';
  const clientKey = forwardedFor.split(',')[0]?.trim() || 'anonymous';
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(encoder.encode(' '));

      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(' '));
        } catch {
          // Stream already closed
        }
      }, 3000);

      try {
        const result = await handleTutorExplainWithAi({
          clientKey,
          authorizationHeader: req.headers.get('authorization') ?? undefined,
          body,
        });
        const payload = {
          ...result.body,
          httpStatus: result.status,
        };
        controller.enqueue(encoder.encode(JSON.stringify(payload)));
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error('[netlify/tutor-hint] unhandled error:', msg);
        controller.enqueue(
          encoder.encode(
            JSON.stringify({
              ok: false,
              httpStatus: 500,
              error: `Chưa thể kết nối Gia sư AI lúc này: ${msg}`,
            }),
          ),
        );
      } finally {
        clearInterval(heartbeat);
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: STREAM_JSON_HEADERS,
  });
};
