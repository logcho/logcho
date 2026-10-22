"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, Moon, Pause, Play, Sun, Waves } from "lucide-react";
import { OceanEngine } from "@/lib/ascii-sharks";

type Tab = "work" | "about" | "contact";

export default function Main() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ocean = useRef<OceanEngine | null>(null);
  const [tab, setTab] = useState<Tab>("work");
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [dark, setDark] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const engine = new OceanEngine(canvas.current, [
      { kind: "hammerhead", size: 1.15 },
      { kind: "classic", size: 0.95 },
      { kind: "thresher", size: 0.85 },
    ]);
    ocean.current = engine;
    const onVisibility = () => engine.setPaused(document.hidden || pausedRef.current);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      engine.destroy();
      ocean.current = null;
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  function toggleMotion() {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    ocean.current?.setPaused(next);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("lschoi@smu.edu");
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:lschoi@smu.edu";
    }
  }

  return (
    <main className={`portfolio${dark ? " ocean-dark" : ""}`} id="home">
      <div className="ocean-backdrop" aria-hidden="true">
        <canvas ref={canvas} className="ocean-canvas" />
        <div className="ocean-wash" />
      </div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Logan Choi home" onClick={() => setTab("work")}>
          <span className="wordmark-symbol">lc<span>_</span></span>
          <span>Logan Choi<span className="wordmark-dot">.</span></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          {(["work", "about", "contact"] as const).map((item) => (
            <a key={item} href="#explore" aria-current={tab === item ? "location" : undefined} onClick={() => setTab(item)}>{item}</a>
          ))}
        </nav>
        <a className="header-contact" href="mailto:lschoi@smu.edu">Let’s talk <ArrowUpRight size={15} /></a>
      </header>

      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-eyebrow"><span /> A LITTLE CURIOUS. ALWAYS BUILDING.</div>
        <h1 id="intro-title">Hi, I’m <span>Logan Choi.</span></h1>
        <p className="intro-description">Turning curiosity into code.<br />Software, thoughtful interfaces, and whatever comes next.</p>
        <section className="explore-panel" id="explore" aria-label="Explore my portfolio">
          <div className="panel-topline">
            <div className="panel-tabs" role="tablist" aria-label="Portfolio sections">
              {(["work", "about", "contact"] as const).map((item) => (
                <button key={item} id={`tab-${item}`} role="tab" aria-selected={tab === item} aria-controls={`panel-${item}`} tabIndex={tab === item ? 0 : -1} onClick={() => setTab(item)} onKeyDown={(event) => {
                  const tabs: Tab[] = ["work", "about", "contact"];
                  const index = tabs.indexOf(item);
                  const next = event.key === "ArrowRight" ? tabs[(index + 1) % 3] : event.key === "ArrowLeft" ? tabs[(index + 2) % 3] : event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[2] : null;
                  if (next) { event.preventDefault(); setTab(next); document.getElementById(`tab-${next}`)?.focus(); }
                }}>{item === "work" ? "Explore" : item === "about" ? "About me" : "Say hello"}</button>
              ))}
            </div>
            <span className="panel-index">0{["work", "about", "contact"].indexOf(tab) + 1} / 03</span>
          </div>
          <div className="panel-content" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0}>
            {tab === "work" && <>
              <p className="panel-heading">A few places to find me <ArrowDown size={13} /></p>
              <div className="link-grid">
                <a href="https://github.com/logcho" target="_blank" rel="noopener noreferrer"><Github size={19} strokeWidth={1.5} /><span>GitHub<small>Things I’m building</small></span><ArrowUpRight className="link-arrow" size={15} /></a>
                <a href="https://www.linkedin.com/in/logcho04/" target="_blank" rel="noopener noreferrer"><Linkedin size={19} strokeWidth={1.5} /><span>LinkedIn<small>Let’s connect</small></span><ArrowUpRight className="link-arrow" size={15} /></a>
                <a href="/choi_logan.pdf" target="_blank" rel="noopener noreferrer"><FileText size={19} strokeWidth={1.5} /><span>Résumé<small>A little more context</small></span><ArrowUpRight className="link-arrow" size={15} /></a>
              </div>
            </>}
            {tab === "about" && <div className="about-content"><p>I’m a software developer studying computer science and data science. I enjoy moving between frontend, backend, and full-stack development.</p><div className="about-bottom"><span>Currently exploring <b>AI & blockchain</b></span><a href="/choi_logan.pdf" target="_blank" rel="noopener noreferrer">My résumé <ArrowUpRight size={14} /></a></div></div>}
            {tab === "contact" && <div className="contact-content"><p>Have something in mind? Let’s make it happen.</p><div className="contact-actions"><a href="mailto:lschoi@smu.edu"><Mail size={17} /> lschoi@smu.edu <ArrowRight size={16} /></a><button onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}>{copied ? <Check size={16} /> : <Copy size={16} />}</button></div><span className="copy-status" role="status">{copied ? "Email copied to clipboard." : "A conversation is a good place to start."}</span></div>}
          </div>
          <div className="panel-footer"><span className="status-dot" /><span>Open to interesting conversations</span><span className="footer-spark">✳︎</span></div>
        </section>
        <p className="ocean-invitation"><Waves size={14} strokeWidth={1.4} /> A small ocean of possibilities. Move your cursor.</p>
      </section>

      <footer className="site-footer">
        <div className="footer-note"><span className="coordinate-cross">+</span><span>BUILT WITH CURIOSITY<span className="footer-divider">/</span>© {new Date().getFullYear()} LOGAN CHOI</span></div>
        <div className="ocean-controls"><span className="live-label"><span /> {paused ? "OCEAN PAUSED" : "OCEAN LIVE"}</span><button onClick={toggleMotion} aria-label={paused ? "Resume ocean animation" : "Pause ocean animation"} aria-pressed={paused}>{paused ? <Play size={14} /> : <Pause size={14} />}</button><span className="control-divider" /><button onClick={() => setDark((value) => !value)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button></div>
      </footer>
      <a className="ocean-credit" href="https://github.com/stackedlol/ascii-sharks" target="_blank" rel="noopener noreferrer">ASCII ocean by stacked <ArrowUpRight size={10} /></a>
    </main>
  );
}
