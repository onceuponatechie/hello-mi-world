"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { klariaDeckPath, klariaDeckPreviewCount, klariaDeckTitles, klariaSlideSrc } from "@/content/klaria-deck";

export function KlariaDeckViewer({ full = false }: { full?: boolean }) {
  const count = full ? klariaDeckTitles.length : klariaDeckPreviewCount;
  const [index, setIndex] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const move = (direction: number) => setIndex(current => Math.max(0, Math.min(count - 1, current + direction)));

  useEffect(() => {
    const container = rail.current;
    const selected = container?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!container || !selected) return;
    const left = selected.offsetLeft;
    const right = left + selected.offsetWidth;
    if (left < container.scrollLeft || right > container.scrollLeft + container.clientWidth) {
      container.scrollTo({ left: Math.max(0, left - (container.clientWidth - selected.offsetWidth) / 2), behavior: "auto" });
    }
  }, [index]);

  // Accept a page anchor when arriving from a deck citation.
  useEffect(() => {
    if (!full) return;
    const readHash = () => {
      const match = window.location.hash.match(/^#slide-(\d+)$/);
      if (match) setIndex(Math.max(0, Math.min(count - 1, Number(match[1]) - 1)));
    };
    const frame = requestAnimationFrame(readHash);
    window.addEventListener("hashchange", readHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", readHash); };
  }, [count, full]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault(); setIndex(e.key === "Home" ? 0 : count - 1);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || e.pointerType === "pen") touch.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
  };

  return <section className={`kd-viewer${full ? " kd-viewer-full" : ""}`} aria-label={full ? "Full Klaria strategy deck" : "Klaria strategy deck preview"} onKeyDown={onKeyDown}>
    {!full && <div className="kd-viewer-heading">
      <div><h3>Inside the strategy deck</h3><p>Slides 1–19 of 38</p></div>
      <Link href={klariaDeckPath} className="kd-open">View full deck <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </div>}
    <div className="kd-slide-stage" tabIndex={0} aria-label="Current slide. Use left and right arrow keys to navigate." onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { touch.current = null; }}>
      <img src={klariaSlideSrc(index)} alt={`Slide ${index + 1}: ${klariaDeckTitles[index]}`} width={1600} height={900} draggable={false} loading={full ? "eager" : "lazy"} />
    </div>
    <div className="kd-controls">
      <div className="kd-caption" aria-live="polite" aria-atomic="true"><span>{String(index + 1).padStart(2, "0")} / {count}</span><p>{klariaDeckTitles[index]}</p></div>
      <div className="kd-buttons">
        <button type="button" className="kd-icon-button" aria-label="Previous slide" title="Previous slide" disabled={index === 0} onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
        <button type="button" className="kd-icon-button" aria-label="Next slide" title="Next slide" disabled={index === count - 1} onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
        {full && <a className="kd-icon-button" aria-label="Open current slide at full size in a new tab" title="Open full-size slide" href={klariaSlideSrc(index)} target="_blank" rel="noreferrer"><Maximize2 size={16} aria-hidden="true" /></a>}
      </div>
    </div>
    <div className="kd-thumbnails" ref={rail} data-lenis-prevent aria-label="Choose a slide">
      {klariaDeckTitles.slice(0, count).map((title, i) => <button key={i} type="button" aria-label={`Go to slide ${i + 1}: ${title}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}>
        <img src={klariaSlideSrc(i)} alt="" width={1600} height={900} loading="lazy" draggable={false} />
        <span>{String(i + 1).padStart(2, "0")}</span>
      </button>)}
    </div>
  </section>;
}
