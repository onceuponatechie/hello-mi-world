"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export type ContentsEntry = readonly [id: string, label: string];

export function SectionContents({ entries, className, label, backToTop = false }: {
  entries: readonly ContentsEntry[];
  className: string;
  label: string;
  backToTop?: boolean;
}) {
  const [active, setActive] = useState(entries[0]?.[0] ?? "");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = window.innerWidth <= 780 ? 110 : 80;
      let next = entries[0]?.[0] ?? "";
      for (const [id] of entries) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) next = id;
      }
      setActive(next);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [entries]);

  function jump(id: string) {
    const section = document.getElementById(id);
    if (!section) return;
    setActive(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
    section.scrollIntoView({ block: "start", behavior: "instant" });
  }

  return <aside className={`${className} section-contents`}>
    <p className="contents-heading">{label}</p>
    <nav className="contents-desktop" aria-label={label}>
      {entries.map(([id, text]) => <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}>{text}</a>)}
      {backToTop && <a href="#top" className="contents-top">Back to top ↑</a>}
    </nav>
    <div className="contents-mobile">
      <label><span>Jump to</span><span className="contents-select"><select aria-label={label} value={active} onChange={event => jump(event.target.value)}>
        {entries.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
      </select><ChevronDown size={15} aria-hidden="true" /></span></label>
      {backToTop && <a href="#top" className="contents-mobile-top" aria-label="Back to top">↑</a>}
    </div>
  </aside>;
}
