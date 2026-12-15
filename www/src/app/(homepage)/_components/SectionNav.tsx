"use client"

import { useEffect, useState } from "react"

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
]

// Section links in the left column; the one you are reading gets the long line.
export default function SectionNav() {
  const [active, setActive] = useState("about")

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)

    const pick = () => {
      // At the bottom of the page the last section wins, even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive(els[els.length - 1].id)
        return
      }
      const line = Math.min(window.innerHeight * 0.35, 200)
      let current = els[0].id
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      setActive(current)
    }

    pick()
    window.addEventListener("scroll", pick, { passive: true })
    window.addEventListener("resize", pick)
    return () => {
      window.removeEventListener("scroll", pick)
      window.removeEventListener("resize", pick)
    }
  }, [])

  return (
    <nav className="pf-nav" aria-label="Sections">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
          <span aria-hidden="true" />
          {s.label}
        </a>
      ))}
    </nav>
  )
}
