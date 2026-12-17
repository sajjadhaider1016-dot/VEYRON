import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · VYRON admin" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="admin min-h-dvh bg-paper text-graphite">{children}</div>;
}
