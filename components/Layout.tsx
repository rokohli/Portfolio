import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/lib/content";
import { Icon, resumes } from "./Portfolio";

const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

function Brand({ current }: { current?: boolean }) {
  return <Link href="/" className="brand" aria-current={current ? "page" : undefined}><span aria-hidden="true">RK</span>{site.name}</Link>;
}

function Header({ path }: { path: string }) {
  const [panel, setPanel] = useState<"resume" | "mobile" | null>(null);
  const [dark, setDark] = useState(false);
  const resume = useRef<HTMLDivElement>(null);
  const resumeButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLElement>(null);
  const projectsCurrent = path.startsWith("/projects/");

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let preference;
      try { preference = localStorage.getItem("theme"); } catch {}
      const next = preference === "dark" || (preference !== "light" && system.matches);
      document.documentElement.classList.toggle("t-dark", next);
      document.documentElement.classList.toggle("t-light", !next);
      setDark(next);
    }
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    const trigger = panel === "mobile" ? mobileButton.current : resumeButton.current;
    const media = window.matchMedia("(max-width: 760px)");
    const overflow = document.body.style.overflow;
    if (panel === "mobile") {
      document.body.style.overflow = "hidden";
      mobilePanel.current?.querySelector("a")?.focus();
    } else {
      resume.current?.querySelector<HTMLAnchorElement>("[role=menuitem]")?.focus();
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setPanel(null);
        trigger?.focus();
      }
      if (panel === "mobile" && event.key === "Tab") {
        const links = Array.from(mobilePanel.current?.querySelectorAll("a") ?? []);
        const first = links[0];
        const last = links[links.length - 1];
        if (event.shiftKey && document.activeElement === trigger) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          trigger?.focus();
        } else if (!event.shiftKey && document.activeElement === trigger) {
          event.preventDefault();
          first?.focus();
        }
      }
      if (panel === "resume" && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        const links = Array.from(resume.current?.querySelectorAll<HTMLAnchorElement>("[role=menuitem]") ?? []);
        if (!links.length) return;
        event.preventDefault();
        const current = links.findIndex((link) => link === document.activeElement);
        const index = event.key === "Home" ? 0 : event.key === "End" ? links.length - 1
          : (current + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links[index].focus();
      }
    }
    function onOutside(event: PointerEvent) {
      if (panel === "resume" && event.target instanceof Node && !resume.current?.contains(event.target)) setPanel(null);
    }
    const closeOnResize = () => setPanel(null);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    media.addEventListener("change", closeOnResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      media.removeEventListener("change", closeOnResize);
    };
  }, [panel]);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle("t-dark", next);
    document.documentElement.classList.toggle("t-light", !next);
    setDark(next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  }

  return <header className={`site-header${panel === "mobile" ? " mobile-open" : ""}`}>
    <div className="wrap header-row">
      <Brand current={path === "/"} />
      <nav aria-label="Primary" className="desktop-nav">
        {nav.map(({ href, label }) => <Link key={href} href={href} aria-current={label === "Projects" && projectsCurrent ? "page" : undefined}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <div className="resume-disclosure" ref={resume} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPanel((current) => current === "resume" ? null : current);
        }}>
          <button type="button" ref={resumeButton} className="button small" aria-haspopup="menu" aria-expanded={panel === "resume"} aria-controls={panel === "resume" ? "resume-menu" : undefined} onClick={() => setPanel(panel === "resume" ? null : "resume")} onKeyDown={(event) => {
            if (panel !== "resume" && event.key === "ArrowDown") {
              event.preventDefault();
              event.stopPropagation();
              setPanel("resume");
            }
          }}>Résumé <Icon name="chevron" /></button>
          {panel === "resume" && <div id="resume-menu" role="menu" aria-label="Résumé downloads" className="resume-menu">
            {resumes.map((item) => <a key={item.id} href={item.href} role="menuitem" tabIndex={-1} target="_blank" rel="noopener" download onClick={() => { resumeButton.current?.focus(); setPanel(null); }}>
              <strong>{item.title} · PDF</strong><span>{item.summary}</span>
            </a>)}
          </div>}
        </div>
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}><Icon name={dark ? "sun" : "moon"} /></button>
        <button type="button" className="icon-button mobile-toggle" ref={mobileButton} aria-label={panel === "mobile" ? "Close menu" : "Open menu"} aria-controls="mobile-nav" aria-expanded={panel === "mobile"} onClick={() => setPanel(panel === "mobile" ? null : "mobile")}><Icon name={panel === "mobile" ? "close" : "menu"} /></button>
      </div>
    </div>
    <nav ref={mobilePanel} id="mobile-nav" className="wrap mobile-nav" aria-label="Mobile" hidden={panel !== "mobile"}>
      {[{ href: "/", label: "Home" }, ...nav].map(({ href, label }) => <Link className="mobile-nav-link" key={href} href={href} aria-current={(href === "/" && path === "/") || (label === "Projects" && projectsCurrent) ? "page" : undefined} onClick={() => setPanel(null)}>{label}</Link>)}
      <div className="mobile-resumes">
        <span className="mono">Résumé</span>
        {resumes.map((item) => <a key={item.id} className={`button ${item.id === "software" ? "solid" : ""}`} href={item.href} target="_blank" rel="noopener" download onClick={() => { mobileButton.current?.focus(); setPanel(null); }}><Icon name="download" />{item.title}</a>)}
      </div>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="wrap">
    <div className="footer">
      <div className="footer-columns">
        <div className="footer-brand"><Brand /><p>Computer Engineering at UIUC, Class of 2028.</p></div>
        <nav aria-label="Footer" className="footer-links"><span className="mono">Navigate</span>{[{ href: "/", label: "Home" }, ...nav].map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <div className="footer-links"><span className="mono">Résumé</span>{resumes.map((item) => <a key={item.id} href={item.href} target="_blank" rel="noopener" download>{item.title} · PDF</a>)}</div>
        <div className="footer-links"><span className="mono">Elsewhere</span><a href={`mailto:${site.email}`}>Email</a><a href={site.linkedin}>LinkedIn</a><a href={site.github}>GitHub</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Rohan Kohli</span><span>{site.location}</span></div>
    </div>
  </footer>;
}

export default function Layout({ title, description, path, children }: { title: string; description: string; path: string; children: ReactNode }) {
  const canonical = `${site.url}${path}`;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    email: site.email,
    url: site.url,
    jobTitle: "Computer Engineering Student",
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Illinois Urbana-Champaign" },
    sameAs: [site.github, site.linkedin],
    description: site.positioning,
  };
  return <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="author" content={site.name} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${site.url}/social.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Rohan Kohli — Computer Engineering at UIUC" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={`${site.url}/social.png`} />
      <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      <link rel="icon" href="/icon.png" sizes="32x32" />
      {path === "/" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />}
    </Head>
    <a className="skip" href="#content">Skip to content</a>
    <Header path={path} />
    <main id="content" className="wrap" tabIndex={-1}>{children}</main>
    <Footer />
  </>;
}
