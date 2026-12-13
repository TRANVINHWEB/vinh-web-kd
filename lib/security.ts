/**
 * Chỉ cho phép đường dẫn nội bộ tương đối (/...) hoặc URL https:// hợp lệ.
 * Ngăn chặn tấn công XSS qua javascript: hoặc data: URI.
 */
export function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeHref(href: string, fallback = "/"): string {
  return isSafeHref(href) ? href.trim() : fallback;
}