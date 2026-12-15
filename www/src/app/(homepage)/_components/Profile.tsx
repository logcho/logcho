import Image from "next/image"
import { experience, profile, projects } from "@/lib/content"
import SectionNav from "./SectionNav"
import Thumb from "./Thumb"

// "Jun 2026 – Aug 2026" → "Jun – Aug 2026"; spans across years show the years only;
// open-ended roles keep their start, e.g. "Aug 2026 – Present".
function shortDates(dates: string) {
  const [start, end] = dates.split("–").map((d) => d.trim().split(" "))
  if (end.length === 1) return `${start.join(" ")} – ${end[0]}`
  if (start[1] === end[1]) return `${start[0]} – ${end[0]} ${end[1]}`
  return `${start[1]} – ${end[1]}`
}

// Renders **text** as highlighted text, everything else as is.
function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <strong key={i}>{part}</strong> : part,
      )}
    </>
  )
}

// A project is live when its link goes to its own site rather than to its source code.
const isLive = (href: string) => !href.includes("github.com")

// Live projects first, then ones with a screenshot; otherwise keep the order in content.ts.
const rank = (p: (typeof projects)[number]) => (isLive(p.href) ? 2 : 0) + ("image" in p && p.image ? 1 : 0)
const ordered = [...projects].sort((a, b) => rank(b) - rank(a))

export default function Profile() {
  return (
    <div className="profile">
      <div className="pf-wrap">
        <header className="pf-side">
          <div>
            <h1>{profile.name}</h1>
            <p className="pf-title">{profile.title}</p>
            <p className="pf-intro">{profile.intro}</p>
          </div>
          <SectionNav />
          <ul className="pf-links">
            <li><a href={profile.github}>GitHub</a></li>
            <li><a href={profile.linkedin}>LinkedIn</a></li>
            <li><a href={`mailto:${profile.email}`}>Email</a></li>
            <li><a href={profile.resumeHref}>Résumé ↗</a></li>
          </ul>
          <p className="pf-status"><span aria-hidden="true" />{profile.availability}</p>
        </header>

        <main className="pf-main">
          <section id="about" className="pf-about" aria-label="About">
            {profile.about.map((p) => (
              <p key={p}><Emphasis text={p} /></p>
            ))}
          </section>

          <section id="experience" className="pf-list" aria-label="Experience">
            <h2 className="pf-heading">Experience</h2>
            {experience.map((job) => (
              <article key={job.org} className="pf-row">
                <p className="pf-meta">{shortDates(job.dates)}</p>
                <div>
                  <h3>{job.role} · {job.org.replace("Southern Methodist University", "SMU")}</h3>
                  <p className="pf-body">{job.summary}</p>
                </div>
              </article>
            ))}
            <a className="pf-more" href={profile.resumeHref}>View full résumé ↗</a>
          </section>

          <section id="projects" className="pf-list" aria-label="Projects">
            <h2 className="pf-heading">Projects</h2>
            {ordered.map((project) => (
              <a key={project.slug} className="pf-row pf-project" href={project.href}>
                {project.image ? (
                  <Image
                    className="pf-thumb"
                    src={project.image}
                    alt={isLive(project.href) ? `${project.linkLabel} home page` : `${project.name} screenshot`}
                    width={1660}
                    height={2076}
                    quality={90}
                    sizes="140px"
                  />
                ) : (
                  <Thumb slug={project.slug} />
                )}
                <div>
                  <h3>{project.name} <span aria-hidden="true">↗</span></h3>
                  <p className={isLive(project.href) ? "pf-url pf-live" : "pf-url"}>
                    {isLive(project.href) ? project.linkLabel : `Source · ${project.linkLabel.replace("github/", "github.com/logcho/")}`}
                  </p>
                  <p className="pf-body">{project.caption}</p>
                  <p className="pf-tags">{project.stack.slice(0, 4).join(" · ")}</p>
                </div>
              </a>
            ))}
          </section>

          <footer className="pf-foot">Built with Next.js, set in Geist. © {new Date().getFullYear()} {profile.name}.</footer>
        </main>
      </div>
    </div>
  )
}
