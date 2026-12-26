import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/TouchBand";
import { SectionContents, type ContentsEntry } from "@/components/SectionContents";
import { MarketReportVisual, type ReportVisualKey } from "@/components/MarketReportVisuals";
import { healthcareResearch } from "@/content/healthcare-research";
import report from "@/content/nigeria-healthcare-report.json";

type Block =
  | { kind: "paragraph" | "quote" | "part" | "subheading"; text: string }
  | { kind: "rule" }
  | { kind: "list"; items: string[]; ordered: boolean; start: number; sourceList: boolean }
  | { kind: "table"; cells: string[][] };
type Section = { id: string; title: string; blocks: Block[] };

const titleId = (title: string) => {
  const numbered = title.match(/^([0-9]+|[A-F])\. /);
  if (numbered) return `section-${numbered[1].toLowerCase()}`;
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};

/* The snapshot is the complete Notion report, not a summary. Only its limited
   formatting vocabulary is interpreted; no raw HTML is injected. */
function parseReport(body: string) {
  const lines = body.split(/\r?\n/);
  const sections: Section[] = [{ id: "report-introduction", title: "Introduction", blocks: [] }];
  let current = sections[0];
  let i = 0;
  const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (line.startsWith("## ")) {
      const title = line.slice(3);
      current = { id: titleId(title), title, blocks: [] };
      sections.push(current); i++; continue;
    }
    if (line.startsWith("### ")) { current.blocks.push({ kind: "subheading", text: line.slice(4) }); i++; continue; }
    if (line === "---") { current.blocks.push({ kind: "rule" }); i++; continue; }
    if (/^<b>PART (ONE|TWO)/.test(line)) { current.blocks.push({ kind: "part", text: line }); i++; continue; }
    if (line.startsWith("|") && /^\|\s*[-:]+/.test(lines[i+1]?.trim() ?? "")) {
      const rows = [cells(line)]; i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(cells(lines[i])); i++; }
      current.blocks.push({ kind: "table", cells: rows }); continue;
    }
    if (line === "<ol>") {
      const raw: string[] = []; i++;
      while (i < lines.length && lines[i].trim() !== "</ol>") { raw.push(lines[i]); i++; }
      i++;
      const items = [...raw.join("\n").matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => m[1].trim());
      current.blocks.push({ kind: "list", items, ordered: true, start: 1, sourceList: false }); continue;
    }
    const ordered = /^\d+\. /.test(line);
    if (ordered || /^- /.test(line)) {
      const items: string[] = []; const start = ordered ? Number(line.match(/^\d+/)?.[0]) : 1;
      const pattern = ordered ? /^\d+\. / : /^- /;
      while (i < lines.length && pattern.test(lines[i].trim())) { items.push(lines[i].trim().replace(pattern, "")); i++; }
      current.blocks.push({ kind: "list", items, ordered, start, sourceList: current.id === "sources" }); continue;
    }
    if (line.startsWith("> ")) { current.blocks.push({ kind: "quote", text: line.slice(2) }); i++; continue; }
    current.blocks.push({ kind: "paragraph", text: line }); i++;
  }
  return sections;
}

const sections = parseReport(report.body);
// The source opens with the same subtitle displayed in the page header.
if (sections[0].blocks[0]?.kind === "paragraph" && sections[0].blocks[0].text === `<i>${healthcareResearch.summary}</i>`) sections[0].blocks.shift();
const entries: ContentsEntry[] = sections.map(({ id, title }) => [id, title]);
const tokenPattern = /<(b|i)>([\s\S]*?)<\/\1>|\[([^\]]+)\]\((https?:\/\/[^\s)]+(?:\([^)]*\)[^\s)]*)?)\)|\\\[(\d+)\\\]/g;
const clean = (value: string) => value.replace(/\\([\[\]$])/g, "$1");

function inline(text: string): ReactNode[] {
  const result: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(tokenPattern)) {
    const index = m.index ?? 0;
    if (index > last) result.push(clean(text.slice(last, index)));
    if (m[1] === "b") result.push(<strong key={index}>{inline(m[2])}</strong>);
    else if (m[1] === "i") result.push(<em key={index}>{inline(m[2])}</em>);
    else if (m[3] && m[4]) result.push(<a key={index} href={m[4]} target="_blank" rel="noreferrer">{inline(m[3])}</a>);
    else if (m[5]) result.push(<a key={index} href={`#source-${m[5]}`} className="mr-cite" aria-label={`Source ${m[5]}`}>[{m[5]}]</a>);
    last = index + m[0].length;
  }
  if (last < text.length) result.push(clean(text.slice(last)));
  return result;
}

function ReportBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case "paragraph": return <p>{inline(block.text)}</p>;
    case "quote": return <blockquote>{inline(block.text)}</blockquote>;
    case "part": return <div className="mr-part">{inline(block.text)}</div>;
    case "rule": return <hr />;
    case "subheading": return <h3>{inline(block.text)}</h3>;
    case "table": return <div className="mr-table-wrap" tabIndex={0} role="region" aria-label="Research comparison table"><table><thead><tr>{block.cells[0].map((cell, i) => <th scope="col" key={i}>{inline(cell)}</th>)}</tr></thead><tbody>{block.cells.slice(1).map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{inline(cell)}</th> : <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return <Tag start={block.ordered ? block.start : undefined} className={block.sourceList ? "mr-sources" : undefined}>{block.items.map((item, i) => <li id={block.sourceList ? `source-${block.start + i}` : undefined} key={i}>{inline(item)}</li>)}</Tag>;
    }
  }
}
// Insert optional figures after their supporting passages, without moving or
// editing the original report's blocks.
function visualAfter(sectionId: string, block: Block): ReportVisualKey | undefined {
  if (block.kind === "paragraph") {
    if (sectionId === "section-1" && block.text.startsWith("<b>Most care is paid for at the counter.</b>")) return "payment";
    if (sectionId === "section-2" && block.text.startsWith("<b>The numbers behind the complaint.</b>")) return "funding";
    if (sectionId === "section-6" && block.text.startsWith("<b>People.</b>")) return "workforce";
  }
  if (block.kind === "table") {
    if (sectionId === "section-10" && block.cells[0][0] === "State or territory") return "igr";
    if (sectionId === "section-a" && block.cells[0][0] === "Handoff") return "journey";
    if (sectionId === "section-e" && block.cells[0][0] === "Each month" && block.cells[0][1] === "Illustrative amount") return "margin";
  }
}

export function MarketReport() {
  return <div id="top" className="site-base research-page market-report" tabIndex={-1}>
    <div className="inner-nav"><Nav /></div>
    <main>
      <header className="research-header mr-header">
        <Link href="/research-vault" className="research-back">All research</Link>
        <div className="research-meta"><span>Market intelligence / Healthcare economics</span><span>Full report · 22 Nov 2026</span></div>
        <h1>{healthcareResearch.title}</h1>
        <p>{healthcareResearch.summary}</p>
        <dl><div><dt>Author</dt><dd>Essy Udeme · Independent market research</dd></div><div><dt>Evidence</dt><dd>96 numbered sources · 13 tables<br />Method &amp; limitations included</dd></div></dl>
      </header>
      <div className="research-layout mr-layout">
        <SectionContents entries={entries} className="research-toc mr-toc" label="Report contents" backToTop />
        <article className="research-article mr-body">
          {sections.map((section, i) => <section key={section.id} id={section.id} className={i === 0 ? "mr-introduction" : ""} aria-label={section.title}>
            {i !== 0 && <h2>{section.title}</h2>}
            {section.blocks.map((block, j) => { const visual = visualAfter(section.id, block); return <Fragment key={j}><ReportBlock block={block} />{visual && <MarketReportVisual visual={visual} />}</Fragment>; })}
          </section>)}
          <aside className="mr-related"><span>Applied research</span><h2>What happens when you apply this to a healthcare business?</h2><p>Klaria&apos;s market-entry strategy takes these findings into the service design, financial model and entry decision.</p><Link href="/builds/klaria" className="hero-secondary">Read the Klaria case study <ArrowUpRight size={15} aria-hidden="true" /></Link></aside>
          <nav className="research-next" aria-label="More research"><Link href="/research-vault">Back to Research Vault</Link><Link href="/research-vault/nigeria-internet-use"><span>Read next</span><strong>An internet user is not a ready customer.</strong></Link></nav>
        </article>
      </div>
    </main>
    <Footer />
  </div>;
}
