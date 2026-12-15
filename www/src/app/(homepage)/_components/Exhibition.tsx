import Image from "next/image"
import { cv, profile, projects } from "@/lib/content"
import { getContributions } from "@/lib/github-contributions"
import Plate from "./Plate"
import SelfPortrait from "./SelfPortrait"

const numerals = ["I.", "II.", "III.", "IV.", "V.", "VI.", "VII.", "VIII."]

export default async function Exhibition() {
  const days = profile.portrait ? [] : await getContributions(profile.githubUser, 2024)

  return (
    <main className="exhibition">
      <svg width="0" height="0" className="sr-svg" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.22" />
          </feComponentTransfer>
        </filter>
      </svg>

      <header className="ex-header">
        <span>{profile.name}</span>
        <span className="ex-muted">Works, 2024 — ongoing</span>
      </header>

      <section className="ex-entrance" aria-label="Portrait">
        <div className="ex-portrait">
          {profile.portrait ? (
            <Image src={profile.portrait} alt={`Portrait of ${profile.name}`} fill sizes="340px" priority />
          ) : (
            <SelfPortrait days={days} />
          )}
        </div>
        <div className="ex-label">
          <div className="ex-serif">{profile.name}</div>
          <div className="ex-muted">b. Dallas, Texas</div>
          <p>{profile.portraitNote}</p>
          <div className="ex-serif">{profile.portraitTitle}</div>
          <div className="ex-muted">{profile.portraitMedium}</div>
        </div>
      </section>

      <section className="ex-statement">
        <h1>
          {profile.statement[0]}
          <br />
          {profile.statement[1]} <em>{profile.statement[2]}</em>
        </h1>
      </section>

      <section className="ex-works" aria-label="Selected works">
        {projects.map((project, i) => (
          <figure key={project.slug} className="ex-work">
            {project.image ? (
              <a className="ex-shot" href={project.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <Image src={project.image} alt="" width={1660} height={2076} quality={90} sizes="(max-width: 900px) 88vw, 400px" />
              </a>
            ) : (
              <Plate slug={project.slug} />
            )}
            <figcaption>
              <div className="ex-muted">{numerals[i]}</div>
              <h2 className="ex-title">{project.title}</h2>
              <div className="ex-muted">{project.medium}</div>
              <p>{project.caption}</p>
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {project.href.includes("github.com") ? "View source" : project.linkLabel}
              </a>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="ex-cv" aria-label="Curriculum vitae">
        <div aria-hidden="true" />
        <div className="ex-cv-body">
          <CvGroup title="Positions">
            {cv.positions.map((p) => (
              <CvRow key={p.org} years={p.years}>
                <em className="ex-serif">{p.org}</em>
                {p.detail}
              </CvRow>
            ))}
          </CvGroup>
          <CvGroup title="Grants">
            {cv.grants.map((g) => <CvRow key={g.text} years={g.years}>{g.text}</CvRow>)}
          </CvGroup>
          <CvGroup title="Education">
            {cv.education.map((e) => <CvRow key={e.text} years={e.years}>{e.text}</CvRow>)}
          </CvGroup>
        </div>
      </section>

      <footer className="ex-footer">
        <div className="ex-muted">Commissions &amp; enquiries</div>
        <a className="ex-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <nav className="ex-links" aria-label="Elsewhere">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.resumeHref} target="_blank" rel="noopener noreferrer">CV (PDF)</a>
        </nav>
      </footer>
    </main>
  )
}

function CvGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="ex-muted">{title}</h3>
      <dl className="ex-cv-rows">{children}</dl>
    </div>
  )
}

function CvRow({ years, children }: { years: string; children: React.ReactNode }) {
  return (
    <>
      <dt>{years}</dt>
      <dd>{children}</dd>
    </>
  )
}
