import type { LayoutProps } from "./$types";

export const template = "blank";
export const metadata = {
  title: "Freshbos",
  themeColor: "#0f766e",
  robots: { index: false, follow: false },
  links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
};

export default function Layout({ children }: LayoutProps) {
  return <main>{children}</main>;
}
