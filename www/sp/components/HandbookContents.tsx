import { HandbookToc } from "./HandbookToc";

type Section = { id: string; num: string; title: string };

export function HandbookContents({ sections }: { sections: Section[] }) {
  const firstId = sections[0]?.id ?? "";

  return (
    <HandbookToc>
      <p className="sp-toc-title">In this handbook</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={firstId === section.id ? "location" : undefined}
              className={firstId === section.id ? "is-active" : ""}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", opacity: 0.7 }}>{section.num}</span>
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </HandbookToc>
  );
}
