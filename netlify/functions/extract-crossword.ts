import { handleExtractCrosswordRequest } from '../../server/extractCrosswordHandler.ts';

const STREAM_JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
};

/**
 * Netlify Functions v2 streaming JSON handler.
 * Returning a ReadableStream immediately with leading RFC-8259 JSON whitespace
 * activates Netlify's extended streaming timeout (up to 60s instead of the 10s
 * synchronous cap) so multimodal Gemini crossword extraction never times out with 502.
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
      // Emit initial JSON whitespace immediately so Netlify recognizes a streaming response
      controller.enqueue(encoder.encode(' '));

      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(' '));
        } catch {
          // Stream already closed
        }
      }, 3000);

      try {
        const result = await handleExtractCrosswordRequest({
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
        console.error('[netlify/extract-crossword] unhandled error:', msg);
        controller.enqueue(
          encoder.encode(
            JSON.stringify({
              ok: false,
              httpStatus: 500,
              error: msg || 'Lỗi máy chủ khi xử lý tệp ô chữ. Vui lòng thử lại.',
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
