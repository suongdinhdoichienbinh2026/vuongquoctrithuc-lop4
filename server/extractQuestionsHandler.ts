import {
  ExtractHandlerResponse,
  verifyAdminAuthorization,
} from './extractCrosswordHandler.ts';
import {
  extractQuestionsFromDocumentText,
  extractQuestionsFromPageImages,
} from './questionExtractor.ts';

const ALLOWED_IMAGE_MIMES = new Set<string>([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
]);

const MAX_TOTAL_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB decoded
const MAX_DOCUMENT_TEXT_CHARS = 120_000;

/**
 * Shared server-side handler for POST /api/admin/extract-questions.
 * Works identically in Express (server.ts) and Netlify Functions (netlify/functions/extract-questions.ts).
 */
export async function handleExtractQuestionsRequest(params: {
  authorizationHeader?: string;
  body: Record<string, unknown>;
}): Promise<ExtractHandlerResponse> {
  try {
    const authCheck = await verifyAdminAuthorization(
      params.authorizationHeader,
      'Chỉ tài khoản Admin / quản trị viên mới có quyền trích xuất câu hỏi bằng AI.',
    );
    if (!authCheck.ok) {
      return authCheck.response;
    }

    const body = params.body ?? {};
    const fileName =
      typeof body.fileName === 'string' ? body.fileName.trim().slice(0, 180) : 'tai-lieu';
    const rawSubjectId =
      typeof body.subjectId === 'string' ? body.subjectId.trim().slice(0, 64) : '';
    const hintSubjectId =
      rawSubjectId && rawSubjectId !== 'auto' ? rawSubjectId : undefined;
    const sourceLabel =
      typeof body.sourceLabel === 'string' ? body.sourceLabel.trim().slice(0, 100) : undefined;
    const autoClassifyStructure = body.autoClassifyStructure !== false;

    const rawCatalog = Array.isArray(body.catalog) ? body.catalog.slice(0, 20) : [];
    const catalog = rawCatalog
      .map((s) => {
        if (!s || typeof s !== 'object') return null;
        const subj = s as Record<string, unknown>;
        const id = typeof subj.id === 'string' ? subj.id.trim().slice(0, 64) : '';
        const name = typeof subj.name === 'string' ? subj.name.trim().slice(0, 120) : '';
        if (!id || !name) return null;
        const rawTopics = Array.isArray(subj.topics) ? subj.topics.slice(0, 35) : [];
        const topics = rawTopics
          .map((t) => {
            if (!t || typeof t !== 'object') return null;
            const top = t as Record<string, unknown>;
            const tid = typeof top.id === 'string' ? top.id.trim().slice(0, 128) : '';
            const title = typeof top.title === 'string' ? top.title.trim().slice(0, 160) : '';
            if (!tid || !title) return null;
            const rawLessons = Array.isArray(top.lessons) ? top.lessons.slice(0, 30) : [];
            const lessons = rawLessons
              .map((l) => {
                if (!l || typeof l !== 'object') return null;
                const les = l as Record<string, unknown>;
                const lid = typeof les.id === 'string' ? les.id.trim().slice(0, 128) : '';
                const ltitle = typeof les.title === 'string' ? les.title.trim().slice(0, 160) : '';
                if (!lid || !ltitle) return null;
                return { id: lid, title: ltitle };
              })
              .filter((x): x is { id: string; title: string } => x !== null);
            return { id: tid, title, lessons };
          })
          .filter(
            (x): x is { id: string; title: string; lessons: Array<{ id: string; title: string }> } =>
              x !== null,
          );
        return { id, name, topics };
      })
      .filter(
        (
          x,
        ): x is {
          id: string;
          name: string;
          topics: Array<{ id: string; title: string; lessons: Array<{ id: string; title: string }> }>;
        } => x !== null,
      );

    // Mode A: Word / text extraction
    if (typeof body.documentText === 'string' && body.documentText.trim().length > 0) {
      const trimmedDocText = body.documentText.trim();
      if (trimmedDocText.length > MAX_DOCUMENT_TEXT_CHARS) {
        return {
          status: 413,
          body: {
            ok: false,
            error: 'Nội dung văn bản gửi lên vượt quá giới hạn cho một lượt trích xuất. Vui lòng chia nhỏ tệp.',
          },
        };
      }
      const result = await extractQuestionsFromDocumentText({
        documentText: trimmedDocText,
        fileName,
        hintSubjectId,
        catalog,
        autoClassifyStructure,
        chunkLabel: sourceLabel,
      });
      return {
        status: 200,
        body: { ok: true, data: result },
      };
    }

    // Mode B: One or more page/worksheet images (multi-image upload or rendered PDF pages)
    const rawImages = Array.isArray(body.images) ? body.images.slice(0, 3) : [];
    if (rawImages.length === 0) {
      return {
        status: 400,
        body: { ok: false, error: 'Thiếu dữ liệu ảnh hoặc văn bản tài liệu cần trích xuất.' },
      };
    }

    const validatedImages: Array<{ fileBase64: string; mimeType: string }> = [];
    let totalDecodedBytes = 0;

    for (const entry of rawImages) {
      const imgObj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
      const rawB64 = typeof imgObj.fileBase64 === 'string' ? imgObj.fileBase64.trim() : '';
      const imgMime =
        typeof imgObj.mimeType === 'string' ? imgObj.mimeType.trim().toLowerCase() : '';
      if (!ALLOWED_IMAGE_MIMES.has(imgMime)) {
        return {
          status: 400,
          body: { ok: false, error: 'Định dạng ảnh chưa được hỗ trợ (hỗ trợ PNG, JPG, WebP, GIF).' },
        };
      }
      const cleanB64 = rawB64.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
      if (!cleanB64 || !/^[A-Za-z0-9+/=]+$/.test(cleanB64)) {
        return {
          status: 400,
          body: { ok: false, error: 'Dữ liệu ảnh gửi lên không hợp lệ.' },
        };
      }
      totalDecodedBytes += Math.floor((cleanB64.length * 3) / 4);
      validatedImages.push({ fileBase64: cleanB64, mimeType: imgMime });
    }

    if (totalDecodedBytes > MAX_TOTAL_IMAGE_BYTES) {
      return {
        status: 413,
        body: { ok: false, error: 'Dung lượng ảnh vượt quá giới hạn 10 MB cho mỗi lượt xử lý.' },
      };
    }

    const result = await extractQuestionsFromPageImages({
      images: validatedImages,
      fileName,
      hintSubjectId,
      catalog,
      autoClassifyStructure,
      pageLabel: sourceLabel,
    });

    return {
      status: 200,
      body: { ok: true, data: result },
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    console.error('[extract-questions] error:', rawMsg);

    if (rawMsg === 'GEMINI_API_KEY_MISSING') {
      return {
        status: 500,
        body: {
          ok: false,
          retryable: false,
          error:
            'Máy chủ chưa cấu hình GEMINI_API_KEY. Hãy kiểm tra biến môi trường GEMINI_API_KEY trong Settings > Secrets hoặc trên Netlify.',
        },
      };
    }

    if (/429|RESOURCE_EXHAUSTED|quota/i.test(rawMsg)) {
      return {
        status: 429,
        body: {
          ok: false,
          retryable: true,
          error: 'Hệ thống AI đang chạm giới hạn lượt gọi tạm thời (429). Vui lòng đợi ít giây rồi thử lại.',
        },
      };
    }

    if (/503|502|504|UNAVAILABLE|high demand|overloaded|AI_CALL_TIMEOUT/i.test(rawMsg)) {
      return {
        status: 503,
        body: {
          ok: false,
          retryable: true,
          error: 'Máy chủ AI đang quá tải tạm thời. Hệ thống sẽ tự động thử lại.',
        },
      };
    }

    return {
      status: 500,
      body: {
        ok: false,
        retryable: false,
        error: 'Không thể trích xuất câu hỏi từ tệp này. Vui lòng kiểm tra chất lượng tệp và thử lại.',
      },
    };
  }
}
