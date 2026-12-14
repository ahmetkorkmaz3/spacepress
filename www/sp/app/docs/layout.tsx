import { DocsEnhancements } from "@spacepress/docs";
import "@spacepress/docs/docs.css";
import type { LayoutProps } from "spacepress/app";

export default function ReferenceLayout({ children }: LayoutProps) {
  return (
    <section className="sp-reference" aria-label="SpacePress reference">
      {children}
      <DocsEnhancements />
    </section>
  );
}
