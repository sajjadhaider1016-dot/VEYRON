import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders article Markdown safely. Raw HTML in the source is NOT rendered
 * (react-markdown escapes it unless rehype-raw is added, which it is not),
 * and link/image URLs are limited to http(s), mailto and relative paths.
 */
const SAFE_URL = /^(https?:|mailto:|\/|#)/i;

export function safeUrl(url: string): string {
  const trimmed = url.trim();
  return SAFE_URL.test(trimmed) ? trimmed : "";
}

const components: Components = {
  a: ({ href, children }) => {
    const url = safeUrl(href ?? "");
    if (!url) return <>{children}</>;
    const external = /^https?:/i.test(url);
    return (
      <a href={url} {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}>
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => {
    const url = typeof src === "string" ? safeUrl(src) : "";
    // eslint-disable-next-line @next/next/no-img-element
    return url ? <img src={url} alt={alt ?? ""} loading="lazy" /> : null;
  },
  h1: ({ children }) => <h2>{children}</h2>,
};

export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose-vyron">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components} urlTransform={safeUrl} skipHtml>
        {source}
      </ReactMarkdown>
    </div>
  );
}
