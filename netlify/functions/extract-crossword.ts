import { handleExtractCrosswordRequest } from '../../server/extractCrosswordHandler.ts';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
};

export default async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Phương thức không được hỗ trợ.' }), {
      status: 405,
      headers: JSON_HEADERS,
    });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ error: 'Dữ liệu gửi lên không đúng định dạng JSON.' }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const result = await handleExtractCrosswordRequest({
    authorizationHeader: req.headers.get('authorization') ?? undefined,
    body,
  });

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: JSON_HEADERS,
  });
};
