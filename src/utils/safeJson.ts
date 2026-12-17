export interface SafeJsonResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  rawText: string;
  isJson: boolean;
}

/**
 * Reads an HTTP response as text first and parses JSON safely so non-JSON
 * proxy/gateway responses (e.g. HTML 404/502 pages or plain text like
 * "The page could not be found") never throw raw SyntaxError messages into the UI.
 */
export async function parseJsonResponse<T>(res: Response): Promise<SafeJsonResult<T>> {
  const rawText = await res.text();
  const trimmed = rawText.trim();

  if (!trimmed) {
    return {
      ok: res.ok,
      status: res.status,
      data: null,
      rawText,
      isJson: false,
    };
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const looksLikeJson =
    contentType.includes('application/json') ||
    contentType.includes('+json') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('[');

  if (!looksLikeJson) {
    return {
      ok: res.ok,
      status: res.status,
      data: null,
      rawText,
      isJson: false,
    };
  }

  try {
    const parsed = JSON.parse(trimmed) as T;
    return {
      ok: res.ok,
      status: res.status,
      data: parsed,
      rawText,
      isJson: true,
    };
  } catch {
    return {
      ok: res.ok,
      status: res.status,
      data: null,
      rawText,
      isJson: false,
    };
  }
}
