import Link from "next/link";
import { site, t, paths, projects } from "@/lib/content";
import { Header, Footer, ContactBand, BusinessData } from "./Frame";
import Photo from "./Photo";

const ratios = ["4 / 5", "4 / 5", "4 / 3", "4 / 3"];

// Rows of the project gallery: from `rows` in content.js, or
// automatically two-by-two then one wide, if no rows are given.
function rowsFor(pr, rest) {
  if (pr.rows) {
    const byName = Object.fromEntries(pr.photos.map((p) => [p.file, p]));
    return pr.rows.map((names) => names.map((n) => byName[n]).filter(Boolean)).filter((r) => r.length);
  }
  const out = [];
  for (let i = 0; i < rest.length; ) {
    if (out.length % 2 === 0 && i + 1 < rest.length) { out.push([rest[i], rest[i + 1]]); i += 2; }
    else { out.push([rest[i]]); i += 1; }
  }
  return out;
}

// Two photos side by side get the same shape so their edges line up.
function pairRatio(row) {
  const [a] = row;
  if (!a.w) return "4 / 5";
  return a.h > a.w ? "3 / 4" : "3 / 2";
}

function ProjectCard({ project, lang, ratio }) {
  return (
    <Link href={paths[lang].project(project.slug)} className="card">
      <Photo slug={project.slug} photo={project.photos[0]} lang={lang} ratio={ratio} sizes="(max-width: 1100px) 100vw, 50vw" />
      <div className="card-meta">
        <span className="card-name">{project.name}</span>
        <span className="mono">{[project.architect, project.location[lang], project.year].filter(Boolean).join(" · ")}</span>
      </div>
    </Link>
  );
}

export function HomePage({ lang }) {
  const s = t[lang];
  const p = paths[lang];
  const other = lang === "de" ? paths.en.home : paths.de.home;
  const hero = projects[0];
  return (
    <>
      <BusinessData lang={lang} />
      <Header lang={lang} other={other} />
      <main>
        <section className="wrap">
          <Photo slug={hero.slug} photo={hero.photos[0]} lang={lang} ratio="16 / 9" eager />
          <div className="hero">
            <h1 className="hero-title">{s.heroTitle}</h1>
            <div className="hero-side">
              <p className="lead">{s.heroText}</p>
              <div className="buttons">
                <Link href={`${p.about}#kontakt`} className="btn">{s.ctaRequest}</Link>
                <Link href={p.projects} className="btn btn-line">{s.ctaProjects}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="split wrap rule">
          <p className="mono label">{s.stanceLabel}</p>
          <div className="split-body">
            <p className="quote">{s.stanceQuote}</p>
            <p className="body">{s.stanceText}</p>
          </div>
        </section>

        <section className="wrap rule section">
          <div className="section-head">
            <h2 className="h2">{s.selected}</h2>
            <Link href={p.projects} className="mono">{s.allProjects} →</Link>
          </div>
          <div className="grid-2">
            {projects.slice(0, 4).map((pr, i) => (
              <ProjectCard key={pr.slug} project={pr} lang={lang} ratio={ratios[i]} />
            ))}
          </div>
        </section>

        <section id="leistungen" className="wrap rule section">
          <h2 className="h2 section-gap">{s.servicesTitle}</h2>
          <div className="grid-4">
            {s.services.map(([title, text], i) => (
              <div key={title} className="service">
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{title}</h3>
                <p className="body-s">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="split wrap rule">
          <p className="mono label">{s.processLabel}</p>
          <ol className="steps">
            {s.process.map(([title, text]) => (
              <li key={title}><strong>{title}</strong><span className="body-s">{text}</span></li>
            ))}
          </ol>
        </section>

        <section className="split wrap rule">
          <p className="mono label">{s.clientsLabel}</p>
          <div className="clients">
            {s.clients.map(([group, names]) => (
              <div key={group}>
                <p className="mono">{group}</p>
                <ul>{names.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <ContactBand lang={lang} />
      <Footer lang={lang} />
    </>
  );
}

export function ProjectsPage({ lang }) {
  const s = t[lang];
  const other = lang === "de" ? paths.en.projects : paths.de.projects;
  return (
    <>
      <Header lang={lang} other={other} current="projects" />
      <main className="wrap section">
        <h1 className="h1 section-gap">{s.projectsHeading}</h1>
        <div className="grid-2">
          {projects.map((pr, i) => (
            <ProjectCard key={pr.slug} project={pr} lang={lang} ratio={ratios[i % 4]} />
          ))}
        </div>
      </main>
      <ContactBand lang={lang} />
      <Footer lang={lang} />
    </>
  );
}

export function ProjectPage({ lang, slug }) {
  const s = t[lang];
  const p = paths[lang];
  const i = projects.findIndex((x) => x.slug === slug);
  const pr = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const other = (lang === "de" ? paths.en : paths.de).project(slug);
  const [cover, ...rest] = pr.photos;
  return (
    <>
      <Header lang={lang} other={other} current="projects" />
      <main>
        <section className="wrap project-head">
          <div className="project-title">
            <Link href={p.projects} className="mono">{s.back}</Link>
            <h1 className="h1">{pr.name}</h1>
          </div>
          <dl className="facts">
            {pr.architect ? [<dt key="a" className="mono">{s.facts.architect}</dt>, <dd key="b">{pr.architectUrl ? <a href={pr.architectUrl} className="ext" rel="noopener">{pr.architect}</a> : pr.architect}</dd>] : null}
            {pr.developer ? [<dt key="c" className="mono">{s.facts.developer}</dt>, <dd key="d">{pr.developer}</dd>] : null}
            {pr.client ? [<dt key="e" className="mono">{s.facts.client}</dt>, <dd key="f">{pr.client}</dd>] : null}
            <dt className="mono">{s.facts.location}</dt><dd>{pr.location[lang]}</dd>
            <dt className="mono">{s.facts.year}</dt><dd>{pr.year}</dd>
            <dt className="mono">{s.facts.use}</dt><dd>{pr.use[lang]}</dd>
            <dt className="mono">{s.facts.shot}</dt><dd>{pr.shot[lang]}</dd>
          </dl>
        </section>
        <section className="wrap stack">
          <Photo slug={pr.slug} photo={cover} lang={lang} eager />
          <div className="split split-tight">
            <p className="mono label">{s.aboutProject}</p>
            <p className="body body-l">{pr.text[lang]}</p>
          </div>
          {rowsFor(pr, rest).map((row, r) =>
            row.length === 2 ? (
              <div key={r} className="pair">
                {row.map((ph) => (
                  <Photo key={ph.file || ph.alt.de} slug={pr.slug} photo={ph} lang={lang} ratio={pairRatio(row)} sizes="(max-width: 900px) 100vw, 50vw" />
                ))}
              </div>
            ) : row[0].h > row[0].w ? (
              <div key={r} className="solo">
                <Photo slug={pr.slug} photo={row[0]} lang={lang} sizes="(max-width: 900px) 100vw, 720px" />
              </div>
            ) : (
              <Photo key={r} slug={pr.slug} photo={row[0]} lang={lang} ratio={row[0].w ? undefined : "16 / 9"} />
            )
          )}
        </section>
        <nav className="wrap rule pager" aria-label={lang === "de" ? "Weitere Projekte" : "More projects"}>
          <Link href={p.project(prev.slug)}><span className="mono">{s.prev}</span><span className="pager-name">← {prev.name}</span></Link>
          <Link href={p.project(next.slug)} className="right"><span className="mono">{s.next}</span><span className="pager-name">{next.name} →</span></Link>
        </nav>
      </main>
      <ContactBand lang={lang} heading={s.projectCta} />
      <Footer lang={lang} />
    </>
  );
}

export function AboutPage({ lang }) {
  const s = t[lang];
  const other = lang === "de" ? paths.en.about : paths.de.about;
  return (
    <>
      <BusinessData lang={lang} />
      <Header lang={lang} other={other} current="about" />
      <main>
        <section className="wrap about section">
          <Photo slug="portrait" photo={{ ...site.portrait, alt: { de: s.portraitAlt, en: s.portraitAlt } }} lang={lang} ratio="4 / 5" sizes="(max-width: 900px) 100vw, 460px" />
          <div className="about-text">
            <p className="mono">{s.aboutLabel}</p>
            <h1 className="h1-s">{s.aboutHeading}</h1>
            {s.aboutText.map((x) => <p key={x} className="body">{x}</p>)}
            <dl className="facts cv">
              {s.cv.map(([k, v]) => [<dt key={k} className="mono">{k}</dt>, <dd key={k + "v"}>{v}</dd>])}
            </dl>
          </div>
        </section>
        <section id="kontakt" className="wrap rule section contact">
          <div>
            <h2 className="h2">{s.contactHeading}</h2>
            <p className="body">{s.contactText}</p>
          </div>
          <div className="contact-links">
            <a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent(s.mailSubject)}`}>{s.writeEmail}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phoneLink}`}>{site.phone}</a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function LegalPage({ lang, kind }) {
  const s = t[lang];
  const other = kind === "imprint" ? (lang === "de" ? paths.en.imprint : paths.de.imprint) : (lang === "de" ? paths.en.privacy : paths.de.privacy);
  return (
    <>
      <Header lang={lang} other={other} />
      <main className="wrap section legal">
        <h1 className="h1-s">{kind === "imprint" ? s.imprint : s.privacy}</h1>
        {kind === "imprint" ? (
          <>
            <p className="body">{site.name}<br />{site.street}<br />{site.town}<br />{lang === "de" ? "Schweiz" : "Switzerland"}</p>
            <p className="body">E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a><br />{lang === "de" ? "Telefon" : "Phone"}: <a href={`tel:${site.phoneLink}`}>{site.phone}</a></p>
            <h2 className="h3">{s.disclaimerTitle}</h2>
            <p className="body">{s.disclaimer}</p>
          </>
        ) : (
          <p className="body muted">[{lang === "de" ? "Datenschutzerklärung hier einfügen" : "Insert privacy policy here"}]</p>
        )}
      </main>
      <Footer lang={lang} />
    </>
  );
}
