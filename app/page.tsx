// app/page.tsx
import Link from "next/link";

interface WPPost {
  id: number;
  date: string;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
  };
}

// Loại bỏ thẻ HTML và giải mã entity cơ bản để tránh XSS (không dùng dangerouslySetInnerHTML)
function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

// Chỉ cho phép URL hợp lệ http/https
function getSafeUrl(url?: string): string {
  if (!url) return "#";
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.toString()
      : "#";
  } catch {
    return "#";
  }
}

async function getLatestPosts(): Promise<WPPost[]> {
  try {
    const res = await fetch(
      "https://haviko.vn/wp-json/wp/v2/posts?per_page=4&_embed",
      {
        next: { revalidate: 60 }, // Cache 60 giây
        headers: { Accept: "application/json" },
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Lỗi khi gọi API haviko.vn:", error);
    return [];
  }
}

export default async function HomePage() {
  const posts = await getLatestPosts();

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
        Bài viết mới nhất
      </h1>

      {posts.length === 0 ? (
        <p>Chưa tải được bài viết từ haviko.vn. Vui lòng kiểm tra lại API.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {posts.map((post) => {
            const media = post._embedded?.["wp:featuredmedia"]?.[0];
            const imageUrl = media?.source_url
              ? getSafeUrl(media.source_url)
              : null;
            const postUrl = getSafeUrl(post.link);
            const title = stripHtml(post.title.rendered);
            const excerpt = stripHtml(post.excerpt.rendered);

            return (
              <article
                key={post.id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                  overflow: "hidden",
                  background: "#fff",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={media?.alt_text || title}
                    style={{ width: "100%", height: 170, objectFit: "cover" }}
                    loading="lazy"
                  />
                )}
                <div style={{ padding: 16 }}>
                  <h2 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 8px" }}>
                    <a
                      href={postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#111827", textDecoration: "none" }}
                    >
                      {title}
                    </a>
                  </h2>
                  <p style={{ fontSize: 14, color: "#4b5563", margin: 0 }}>
                    {excerpt.slice(0, 120)}...
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}