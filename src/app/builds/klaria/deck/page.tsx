import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/TouchBand";
import { KlariaDeckViewer } from "@/components/KlariaDeckViewer";
import { klariaDeckCover, klariaDeckPath, klariaDeckPdf, klariaDeckTitles } from "@/content/klaria-deck";

export const metadata: Metadata = {
  title: "Klaria — Market Entry Strategy Deck | Essy Udeme",
  description: "The complete 38-slide Klaria Nigeria market-entry and product strategy presentation.",
  alternates: { canonical: klariaDeckPath },
  openGraph: { images: [{ url: klariaDeckCover, alt: "Should Klaria enter Nigeria? Strategy presentation cover" }] },
};

export default function KlariaDeckPage() {
  return <div className="site-base kc-page kd-page" id="top" tabIndex={-1}>
    <div className="inner-nav"><Nav /></div>
    <main className="kd-page-main">
      <Link href="/builds/klaria#deliverables" className="kd-back"><ArrowLeft size={16} aria-hidden="true" /> Back to the case study</Link>
      <header className="kd-page-header">
        <div><p>{klariaDeckTitles.length} slides · November 2026</p><h1>Klaria: Market-entry strategy</h1></div>
        <a href={klariaDeckPdf} download className="kc-primary"><Download size={17} aria-hidden="true" /> Download PDF</a>
      </header>
      <KlariaDeckViewer full />
      <p className="kd-page-note">The slides preserve the original presentation layout. The PDF includes the complete deck in a searchable, downloadable format.</p>
    </main>
    <Footer />
  </div>;
}
