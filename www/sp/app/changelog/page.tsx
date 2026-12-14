import { Link } from "spacepress/app";
import { PageActions } from "../../components/PageActions";
import { releases } from "../../data/changelog";

export const prerender = true;

export const metadata = {
  title: "Changelog",
  description: "SpacePress release notes with upgrade steps and examples for developers, editors and hosts.",
};

export default function ChangelogPage() {
  return (
    <div className="sp-container-narrow">
      <section className="sp-page-banner">
        <div className="sp-article-head">
          <h1>Changelog</h1>
          <PageActions mdPath="/md/changelog.md" title="SpacePress Changelog" />
        </div>
      </section>
      <div className="sp-changelog">
        {releases.map((release) => (
          <article key={release.id} className="sp-release-entry" id={release.id}>
            <header className="sp-release-head">
              <h2>{release.title}</h2>
              {release.date ? <time dateTime={release.date}>{release.dateLabel}</time> : <span>{release.dateLabel}</span>}
            </header>
            <dl className="sp-release-list">
              {release.changes.map((change) => (
                <div key={change.topic}>
                  <dt><Link href={change.href}>{change.topic}</Link></dt>
                  <dd>{change.text.split("`").map((part, i) => i % 2 === 1 ? <code key={i}>{part}</code> : part)}</dd>
                </div>
              ))}
            </dl>
            <a href={`https://github.com/spacefast/spacepress/compare/${release.compare}`}>Compare changes on GitHub ↗</a>
          </article>
        ))}
        <p><a href="https://github.com/spacefast/spacepress/releases">All releases on GitHub ↗</a></p>
      </div>
    </div>
  );
}
