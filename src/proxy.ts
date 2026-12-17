import { NextResponse, type NextRequest } from "next/server";
import { articles } from "@/content/articles";

const slugs = new Set(articles.map((a) => a.slug));

/**
 * Returns a real 404 status for unknown article slugs. With Cache Components,
 * a notFound() inside the page streams after a 200 shell, so the check runs here.
 */
export function proxy(req: NextRequest) {
  const slug = req.nextUrl.pathname.replace(/^\/research\//, "").replace(/\/$/, "");
  if (slug && !slug.includes("/") && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/_vyron-not-found", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/research/:slug" };
