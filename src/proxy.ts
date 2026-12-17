import { NextResponse, type NextRequest } from "next/server";
import { articles } from "@/content/articles";
import { verifySessionToken } from "@/lib/admin/crypto";

const slugs = new Set(articles.map((a) => a.slug));

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Private admin pages: a real redirect before anything renders. The pages and
  // server actions check the session again, so this is defence in depth.
  if (pathname.startsWith("/admin/")) {
    const secret = process.env.ADMIN_SESSION_SECRET?.trim() || "";
    const ok = secret.length >= 32 && verifySessionToken(req.cookies.get("vyron_admin")?.value, secret);
    if (!ok) return NextResponse.redirect(new URL("/admin", req.url));
    return NextResponse.next();
  }

  // Returns a real 404 status for unknown article slugs. With Cache Components,
  // a notFound() inside the page streams after a 200 shell, so the check runs here.
  const slug = pathname.replace(/^\/insights\//, "").replace(/\/$/, "");
  if (slug && !slug.includes("/") && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/_vyron-not-found", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/insights/:slug", "/admin/:path+"] };
