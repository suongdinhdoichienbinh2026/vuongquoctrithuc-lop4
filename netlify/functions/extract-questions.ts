import { handleExtractQuestionsRequest } from '../../server/extractQuestionsHandler.ts';

const STREAM_JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
};

/**
 * Netlify Functions v2 streaming JSON handler for AI question extraction.
 * Emits leading RFC-8259 JSON whitespace heartbeat to activate Netlify's extended
 * streaming timeout so multi-image / PDF / Word extraction never times out at 10s.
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

  const authorizationHeader = req.headers.get('authorization') ?? undefined;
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
        const result = await handleExtractQuestionsRequest({
          authorizationHeader,
          body,
        });
        const payload = {
          ...result.body,
          httpStatus: result.status,
        };
        controller.enqueue(encoder.encode(JSON.stringify(payload)));
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error('[netlify/extract-questions] unhandled error:', msg);
        controller.enqueue(
          encoder.encode(
            JSON.stringify({
              ok: false,
              httpStatus: 500,
              error: msg || 'Lỗi máy chủ khi trích xuất câu hỏi. Vui lòng thử lại.',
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
