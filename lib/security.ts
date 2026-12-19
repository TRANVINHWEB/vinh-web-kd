export interface SafeHrefOptions {
  readonly allowTel?: boolean;
  readonly allowMailto?: boolean;
}

/**
 * Kiểm tra liên kết an toàn: cho phép đường dẫn nội bộ (/...), https://,
 * và tùy chọn tel: / mailto:. Chặn javascript:, data:, vbscript:, //protocol-relative.
 */
export function isSafeHref(href: string, options?: SafeHrefOptions): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }

  if (options?.allowTel && /^tel:\+?[0-9\s.-]{6,20}$/i.test(trimmed)) {
    return true;
  }

  if (
    options?.allowMailto &&
    /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed)
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Trả về href an toàn hoặc giá trị dự phòng (fallback).
 */
export function sanitizeHref(
  href: string,
  fallback = "/",
  options?: SafeHrefOptions
): string {
  return isSafeHref(href, options) ? href.trim() : fallback;
}

/**
 * Kiểm tra có phải URL https:// bên ngoài hay không (dùng khi cần rel="noopener noreferrer").
 */
export function isExternalHttpsUrl(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith("/")) return false;

  try {
    return new URL(trimmed).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Chỉ cho phép đường dẫn nội bộ hợp lệ để điều hướng an toàn.
 */
export function sanitizeInternalPath(path: string, fallback = "/"): string {
  const trimmed = path.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  return fallback;
}

/**
 * Đảm bảo giá trị bất kỳ luôn trả về chuỗi an toàn.
 */
export function ensureString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

/**
 * Làm sạch chuỗi văn bản thường: loại bỏ ký tự điều khiển, cắt khoảng trắng, giới hạn độ dài.
 */
export function sanitizeText(input: unknown, maxLength = 500): string {
  if (typeof input !== "string") return "";
  const safeMax = Math.max(0, maxLength);
  const cleaned = input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, safeMax);
}

/**
 * Chuyển chuỗi có thể chứa thẻ/mã độc sang văn bản thuần túy an toàn để hiển thị.
 */
export function sanitizePlainText(input: unknown, maxLength = 2000): string {
  if (typeof input !== "string") return "";
  const withoutTags = input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]*>/g, " ");
  return sanitizeText(withoutTags, maxLength);
}

/**
 * Chuẩn hóa số điện thoại di động Việt Nam về dạng 10 số bắt đầu bằng 0 (ví dụ: 0912345678).
 * Trả về chuỗi rỗng nếu không hợp lệ.
 */
export function normalizePhoneVN(input: unknown): string {
  if (typeof input !== "string") return "";
  const digitsOnly = input.replace(/[^0-9+]/g, "");

  let normalized = digitsOnly;
  if (normalized.startsWith("+84")) {
    normalized = "0" + normalized.slice(3);
  } else if (normalized.startsWith("84") && normalized.length >= 11) {
    normalized = "0" + normalized.slice(2);
  }

  return /^0(3|5|7|8|9)[0-9]{8}$/.test(normalized) ? normalized : "";
}

/**
 * Làm sạch tham số tracking (gclid, utm_*) trước khi lưu hoặc gửi kèm đơn hàng.
 */
export function sanitizeTrackingParam(input: unknown, maxLength = 150): string {
  if (typeof input !== "string") return "";
  const safeMax = Math.max(0, maxLength);
  return input
    .trim()
    .replace(/[^a-zA-Z0-9._-]/g, "")
    .slice(0, safeMax);
}