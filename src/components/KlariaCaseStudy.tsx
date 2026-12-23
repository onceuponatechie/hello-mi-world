import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowUpRight, ArrowRight, FileText, Globe2, Presentation, Table2 } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/TouchBand";
import { KlariaModel } from "@/components/KlariaModel";
import type { Build } from "@/content/builds";

const base = "/assets/klaria/";
const report = "https://app.notion.com/p/Nigeria-s-Healthcare-Market-Is-There-a-Genuinely-Attractive-Business-Opportunity-42029e41f43d813699cff527502e5299?source=copy_link";
const model = "https://docs.google.com/spreadsheets/d/1ttv8eIVzmj3bHPpaqs6X-sFd0G4wdYXlEV_nBsfdAYU/edit?gid=1902583512#gid=1902583512";
const website = "https://klaria-healthcare.vercel.app/";
const deck = base + "strategy-deck.pdf";
const chapters = [
  ["brief", "The brief"], ["research", "The market"], ["strategy", "The entry strategy"],
  ["product", "The product"], ["economics", "The numbers"], ["recommendation", "The decision"], ["deliverables", "The work"],
] as const;

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="kc-source" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={12} aria-hidden="true" /></a>;
}
function External({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}
function Chapter({ id, title, children }: { id: (typeof chapters)[number][0]; title: string; children: React.ReactNode }) {
  return <section id={id} className="kc-chapter" aria-labelledby={`${id}-title`}><p className="kc-chapter-label">{chapters.find(([key]) => key === id)?.[1]}</p><h2 id={`${id}-title`}>{title}</h2>{children}</section>;
}

export function KlariaCaseStudy({ next }: { next: Build }) {
  return <div className="site-base kc-page" id="top" tabIndex={-1}>
    <div className="inner-nav"><Nav /></div>
    <main>
      <header className="kc-hero">
        <nav aria-label="Breadcrumb"><Link href="/builds"><ArrowLeft size={15} aria-hidden="true" /> All builds</Link><span> / </span><span>Klaria</span></nav>
        <div className="kc-hero-grid">
          <div>
            <p className="kc-kicker">Healthcare · Market entry · November 2026</p>
            <h1>Should Klaria enter Nigeria?</h1>
            <p className="kc-standfirst">A market-entry strategy for a Ghanaian healthcare brand, from researching the opportunity to designing the service, testing its economics and building a patient-facing website.</p>
            <div className="kc-hero-actions"><a href="#deliverables" className="kc-primary">Explore the deliverables <ArrowDown size={17} aria-hidden="true" /></a><External href={website} className="kc-plain-link">Visit Klaria</External></div>
          </div>
          <div className="kc-hero-image"><img src={base+"cover.webp"} alt="Klaria’s healthcare website alongside the Nigeria market-entry strategy presentation cover" width={1200} height={1200} fetchPriority="high" /></div>
        </div>
        <dl className="kc-project-meta">
          <div><dt>My role</dt><dd>Research, product strategy, financial modelling, design & development</dd></div>
          <div><dt>Scope</dt><dd>Ghana to Nigeria · Outpatient healthcare · B2B2C</dd></div>
          <div><dt>Outputs</dt><dd>Independent report, 38-slide strategy, 13-tab model, website</dd></div>
        </dl>
      </header>

      <div className="kc-decision-banner">
        <div><p>Where the work landed</p><h2>Fund feasibility, not expansion.</h2><p>Test a defined employer-funded care service in Lagos before committing to a full market entry.</p></div>
        <div className="kc-decision-amount"><strong>₦4.52m</strong><span>Month-one spending ceiling, including transfers, subject to verified Ghana cash and costs.</span></div>
      </div>

      <div className="kc-layout">
        <aside className="kc-toc"><p>In this build</p><nav aria-label="Case study contents">{chapters.map(([id,label])=><a href={`#${id}`} key={id}>{label}</a>)}</nav><a href="#top" className="kc-toc-top">Back to top ↑</a></aside>
        <article className="kc-story">
          <Chapter id="brief" title="Klaria had a business to protect.">
            <p>The starting point was a Ghanaian outpatient healthcare brand with three clinics: two in Accra and one in Kumasi. Its six practices were Family Medicine, Paediatrics, Cardiology, Dentistry, Optometry and Physiotherapy. The challenge was not to invent a new healthcare company. It was to decide how an existing one could grow without putting its home business at risk.</p>
            <div className="kc-business-overview">
              <div><span className="kc-mini-label">Existing network in the client scenario</span><strong className="kc-big-number">3</strong><h3>clinics across Ghana</h3><p>Two in Accra, one in Kumasi. Six outpatient practices.</p></div>
              <figure className="kc-payer"><h3>Modelled revenue by payer</h3><div className="kc-payer-bar" role="img" aria-label="60 percent NHIS, 25 percent private and corporate, 15 percent direct payments"><i/><i/><i/></div><dl><div><dt><i />NHIS</dt><dd>60%</dd></div><div><dt><i />Private & corporate</dt><dd>25%</dd></div><div><dt><i />Direct payments</dt><dd>15%</dd></div></dl><figcaption>Planning assumptions, not audited revenue or verified coverage by practice.</figcaption></figure>
            </div>
            <p>It made sense to look beyond Ghana and reduce reliance on one payer. But another clinic in Ghana was also an option. An expansion strategy needed to compare both uses of capital, rather than make a Nigerian launch the inevitable answer.</p>
            <div className="kc-question"><span>The question I needed to answer</span><p>Where is the demand, who will pay for it, what can Klaria deliver, and can the business afford to test it?</p></div>
          </Chapter>

          <Chapter id="research" title="Need is not the same thing as a market.">
            <p>I started outside Klaria. The standalone report examines payment, insurance, the economics of delivering care, patient behaviour, competitors, failed healthtech businesses and the different ways a foreign operator could enter Nigeria.</p>
            <div className="kc-evidence">
              <article><strong>58.3%</strong><h3>of health expenditure paid out of pocket in 2024</h3><p>National Health Accounts. WHO-based estimates use a different series; this is not the proportion of Nigerians able to afford private care.</p><Source href="https://gazettengr.com/out-of-pocket-health-spending-in-nigeria-fell-to-58-3-in-2024-report/">National Health Accounts reporting</Source></article>
              <article><strong>59%</strong><h3>of households with unmet care needs cited cost</h3><p>UNICEF/NBS survey, Dec 2024 to Jan 2025. High need does not guarantee recurring paying demand.</p><Source href="https://www.unicef.org/nigeria/reports/nigeria-mics-plus">UNICEF / NBS</Source></article>
              <article><strong>29.9%</strong><h3>rated good for medicine readiness in one study</h3><p>Among 204 selected primary facilities in six states; 34.8% rated good for equipment readiness. A sample, not a national rate.</p><Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13660913/">PLOS ONE, 2026</Source></article>
            </div>
            <p>Three findings mattered most to the strategy. The patient often isn’t the payer. Care capacity on paper is not the same as reliable delivery. And the cost of running a health business does not disappear just because the interface is digital.</p>
            <div className="kc-report-callout"><FileText size={27} strokeWidth={1.5} aria-hidden="true" /><div><h3>Nigeria’s Healthcare Market: Is There a Genuinely Attractive Business Opportunity?</h3><p>My independent market report covers the wider market, with source notes, working examples and methodology. It stands on its own, beyond this particular brand.</p><External href={report} className="kc-text-link">Read the full research report</External></div></div>
          </Chapter>

          <Chapter id="strategy" title="Find a paying customer before building the service.">
            <p>I compared four ways Klaria could use its next cedi. Running a clinic or acquiring an operator would require much more commitment. Delivering selected specialist services was possible, but not necessarily a good first test. The fourth Ghana clinic established a meaningful alternative.</p>
            <div className="kc-options" role="list" aria-label="Entry options considered">
              <div role="listitem" className="kc-option-chosen"><span>First to investigate</span><h3>Employer-funded outpatient care</h3><p>Relevant clinical capabilities, a defined buyer, a relatively contained test.</p><ArrowDownRight size={22} aria-hidden="true" /></div>
              <div role="listitem"><span>Alternative</span><h3>Clinic management</h3><p>Manage existing facilities for a fee. Contracting and operating fit still need testing.</p></div>
              <div role="listitem"><span>Alternative</span><h3>Specialist services</h3><p>Bring selected practices to local clinics. Capacity, tariffs and demand vary.</p></div>
              <div role="listitem"><span>Home-market comparator</span><h3>A fourth Ghana clinic</h3><p>Familiar operating environment, but substantial opening and working capital costs.</p></div>
            </div>
            <h3 className="kc-subheading">Why hypertension, why employers, why Lagos?</h3>
            <p>Published workforce evidence made hypertension a sensible first hypothesis; Family Medicine and Cardiology were already within Klaria’s practice mix. Large banks were proposed as the first buyer segment because formal employer benefits and reachable workforces offered a way to test payment and continuity. Industrial and logistics employers remain a second segment if need and access are stronger there.</p>
            <p>The test would be confined to a single Lagos catchment where employees and cleared partner clinics could reach each other. I did not assume that a bank’s national staff count translates into reachable patients.</p>
            <figure className="kc-funnel"><div className="kc-funnel-head"><h3>How a workforce narrows to an active care cohort</h3><span>Illustrative assumptions per 1,000 reachable staff</span></div><div className="kc-funnel-steps">{[["Have hypertension",250],["Diagnosed",125],["Need extra support",63],["Enrol",38],["Remain active",32]].map(([label,value])=><div key={label}><span>{label}</span><div className="kc-funnel-track"><i style={{width:`${Number(value)/250*100}%`}}/></div><strong>{value}</strong></div>)}</div><div className="kc-funnel-result"><strong>212</strong><span>Modelled active members across two employers with 3,334 reachable staff each.</span></div><figcaption>Illustrative funnel from the strategy model. The conversion and retention assumptions require testing with actual employers.</figcaption></figure>
          </Chapter>

          <Chapter id="product" title="Design around the care that happens between visits.">
            <p>The product proposal was Klaria Care Programmes: employer-funded hypertension care delivered through licensed Nigerian clinics. Klaria would coordinate enrolment, care continuity, follow-up and aggregate employer reporting. Clinical decisions remain with licensed partners.</p>
            <figure className="kc-workflow"><h3>The proposed care workflow</h3><ol>{[["Enrol","Eligibility, funding & consent"],["Assess","Clinician sets the plan"],["Deliver","Agreed care"],["Monitor","Follow up missed care"],["Review","Clinician reassesses"]].map(([label,detail],i)=><li key={label}><span>{i+1}</span><h4>{label}</h4><p>{detail}</p></li>)}</ol><figcaption>Build and validate the operational workflow with approved tools first. A dedicated platform can follow once the service works.</figcaption></figure>
            <p>A review of selected public customer reviews exposed specific handoff problems: unconfirmed medicine delivery, fragmented support, failed referrals and interrupted digital access. I translated those observations into product requirements, not claims about every provider.</p>
            <dl className="kc-requirements">
              { [["Medicine delivery unconfirmed","Verify patient receipt"],["Failed provider handoffs","Confirm partner acceptance"],["Fragmented support","Assign a named coordinator"],["Interrupted digital access","Provide a staffed recovery channel"]].map(([issue,requirement])=><div key={issue}><dt>{issue}</dt><ArrowRight size={16} aria-hidden="true" /><dd>{requirement}</dd></div>) }
            </dl>
            <h3 className="kc-subheading">The brand needed a real digital presence.</h3>
            <p>The website serves Klaria as a whole, not the proposed Nigerian pilot alone. I kept the established brand identity and developed a clearer journey through its six practices, clinic locations, organisational care, visit planning and patient support.</p>
            <figure className="kc-site-showcase">
              <div className="kc-browser"><div className="kc-browser-bar"><i/><i/><i/><span>klaria-healthcare.vercel.app</span></div><img src={base+"website-home.webp"} alt="The Klaria homepage with the healthcare consultation hero, practice navigation and visit-planning action" width={1440} height={950} loading="lazy" /></div>
              <figcaption>Working website: Klaria’s homepage brings the existing practices, locations and patient journey together.</figcaption>
            </figure>
            <div className="kc-screen-pair">
              <figure><img src={base+"website-service.webp"} alt="Klaria Family Medicine service page with its practice information and care photography" width={1440} height={950} loading="lazy" /><figcaption>Practice information has its own image, clear scope and a path to plan a visit.</figcaption></figure>
              <figure><img src={base+"website-chat.webp"} alt="The Klaria virtual receptionist open over the website homepage" width={1440} height={900} loading="lazy" /><figcaption>A conversational care desk supports general enquiries, visit navigation and a human-handoff flow.</figcaption></figure>
            </div>
            <p>The care desk is an enquiry and navigation interface, not clinical advice or emergency response. The booking and handoff flows demonstrate how the experience would work; they are not connected to real clinic staff or confirmed appointment inventory.</p>
            <External href={website} className="kc-text-link">Explore the live website</External>
          </Chapter>

          <Chapter id="economics" title="The spreadsheet changed the recommendation.">
            <p>I built the model to challenge the strategy, not to justify it. Rather than start with a revenue target, I modelled the six practice economics in Ghana, payer collection delays, reserves, entry routes, employer contracts, enrolment, partner fees, operating costs, inflation, currency exposure and financing.</p>
            <div className="kc-contrast"><div><span>The first plan</span><strong>250</strong><p>members to break even, under early cost assumptions.</p></div><ArrowRight size={22} aria-hidden="true" /><div><span>The revised base model</span><strong>900</strong><p>members to break even at the proposed ₦700k employer fee.</p></div></div>
            <p>The cost of a credible team, compliance, travel, clinical oversight and provider payments made the original price unworkable. The base plan modelled ₦4.73m in first-care-month running costs, 212 active members and capacity for only 300. At full planned enrolment, the proposed price produces an opening monthly loss of about ₦2.54m.</p>
            <KlariaModel />
            <h3 className="kc-subheading">A better price does not fix the cash problem.</h3>
            <p>The revised pricing hypothesis was ₦2.55m per employer each month, plus charges for care actually delivered. At 106 active members per employer, the monthly bill would be ₦3.61m. That price needs real buyer conversations; it isn’t an accepted offer.</p>
            <div className="kc-cash-comparison">
              <h3>What Ghana can afford to put at risk</h3>
              <div className="kc-cash-row"><span>Modelled unrestricted cash</span><strong>GH¢2.10m</strong></div>
              <div className="kc-cash-row"><span>Protected cash and commitments</span><strong>GH¢1.92m</strong></div>
              <div className="kc-cash-row"><span>Discretionary cash</span><strong>GH¢178.4k</strong></div>
              <div className="kc-cash-row emph"><span>Proposed board risk limit (60% of discretionary cash)</span><strong>GH¢107k</strong></div>
              <p>Only month-one feasibility fits the modelled Ghana cash position. The fourth Ghana clinic also fails the cash test, requiring GH¢1.62m in peak funding. Better claims collection and practice economics are part of the growth strategy.</p>
            </div>
            <p>The workbook tests the effect of alternative entry routes and funding structures, including debt, equity and partner co-funding. None is committed. External capital would not make an unviable service viable.</p>
            <External href={model} className="kc-text-link">Open the full financial model</External>
          </Chapter>

          <Chapter id="recommendation" title="The next decision is smaller than the original ambition.">
            <p>The final recommendation is a tightly scoped month of feasibility, with a spending ceiling of ₦4.52m including transfers, subject to verification of Ghana cash and actual costs. It is not authorisation for a subsidiary, clinic opening or delivery of care.</p>
            <div className="kc-roadmap">
              <div className="kc-roadmap-first"><span>Month 1 · Recommended</span><h3>Feasibility</h3><strong>₦4.52m</strong><p>Test buyer willingness to pay, verify Ghana cash, obtain a written legal opinion and check the costs of continuing.</p></div>
              <div><span>Months 2–3 · Conditional</span><h3>Commercial diligence</h3><strong>₦24.46m additional</strong><p>Assess six sites, clear at least two providers and secure a paid conditional buyer contract.</p></div>
              <div><span>Months 4–12 · Conditional</span><h3>Controlled clinical test</h3><strong>Separate approval</strong><p>Care can start only when all seven readiness gates are cleared and the service is funded at viable terms.</p></div>
            </div>
            <div className="kc-gates"><h3>Seven gates before care starts</h3><ul>{["Verified Ghana accounts","Lawful contracting and billing route","First paid contract","Two cleared clinical partners","Verified delivery costs","Confirmed buyer value","Written board loss limit"].map(gate=><li key={gate}>{gate}</li>)}</ul><p>Stop or revise if month one produces no viable funded route or credible price signal. Stop at day 90 without a paid contract, and at any time for material unresolved safety or privacy risks, a payment breach or the agreed loss cap. If care has begun, arrange a safe clinical handover.</p></div>
            <figure className="kc-slide-sample"><img src={base+"slide-gates.webp"} alt="Strategy deck slide outlining seven readiness gates, stop triggers and clinical renewal checks" width={960} height={540} loading="lazy" /><figcaption>From the strategy deck: the conditions for starting and stopping care.</figcaption></figure>
          </Chapter>

          <Chapter id="deliverables" title="The work, in full.">
            <p>Each deliverable answers a different part of the same business question. The research can be read independently, and the model lets a reader change assumptions rather than take the recommendation on trust.</p>
            <div className="kc-deliverables">
              <article><div className="kc-deliverable-visual kc-report-visual"><FileText size={38} strokeWidth={1.45} aria-hidden="true"/><div><span>Independent market research</span><h3>Nigeria’s Healthcare Market</h3><p>Is there a genuinely attractive business opportunity?</p></div><div className="kc-report-lines" aria-hidden="true"><i/><i/><i/><i/></div></div><div className="kc-deliverable-copy"><span><FileText size={15} aria-hidden="true"/> Research report</span><h3>Market intelligence</h3><p>Market structure, economics, customer behaviour, opportunities, failures and source notes.</p><External href={report} className="kc-text-link">Read report</External></div></article>
              <article><div className="kc-deliverable-visual"><img src={base+"slide-cover.webp"} alt="Cover of the 38-slide Klaria strategy presentation" width={960} height={540} loading="lazy" /></div><div className="kc-deliverable-copy"><span><Presentation size={15} aria-hidden="true"/> 38 slides · PDF</span><h3>Market-entry & product strategy</h3><p>A board-ready argument, from the opportunity to the commercial model and recommendation.</p><External href={deck} className="kc-text-link">View strategy deck</External><a href={deck} download className="kc-download">Download PDF ↓</a></div></article>
              <article><div className="kc-deliverable-visual kc-sheet-visual"><div className="kc-sheet-head"><Table2 size={20} aria-hidden="true"/><span>Financial &amp; investment model</span></div><p>Start here · In use (base)</p><table aria-label="Selected model outputs"><tbody>{[["Full diligence (months 1–3)","₦28.40m"],["Active members at full enrolment","212"],["Peak operating cash need","₦71.71m"],["Money at risk","₦75.64m"],["Proposed board risk limit","₦12.43m"]].map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div><div className="kc-deliverable-copy"><span><Table2 size={15} aria-hidden="true"/> 13 tabs · Google Sheets</span><h3>Financial & investment model</h3><p>Editable assumptions, Ghana and Nigeria economics, scenario analysis, break-even, checks and financing.</p><External href={model} className="kc-text-link">Explore the spreadsheet</External></div></article>
              <article><div className="kc-deliverable-visual"><img src={base+"website-home.webp"} alt="Screenshot of the completed Klaria healthcare website" width={1440} height={950} loading="lazy" /></div><div className="kc-deliverable-copy"><span><Globe2 size={15} aria-hidden="true"/> Working website</span><h3>Klaria Healthcare</h3><p>Responsive brand experience, services, locations, visit planning and conversational care desk.</p><External href={website} className="kc-text-link">Visit the website</External></div></article>
            </div>
            <aside className="kc-reflection"><h3>What I took from this build</h3><p>I began by investigating expansion. The strongest conclusion was to spend less, verify the conditions, and leave room to say no. The point of research and financial modelling is not to make a preferred product sound convincing. It is to change the decision when the evidence says it should change.</p></aside>
            <p className="kc-method-note"><strong>Scope and evidence.</strong> Self-initiated research and product work using a modelled healthcare client scenario. The market research draws on published studies, official reports, competitor offers and selected public reviews, not primary interviews. The Ghana accounts, employer funnel, prices and costs are planning assumptions, not verified client records. The website is a working prototype; its sample reviews, clinical profiles, booking and care-desk flows are illustrative. No live clinical programme, revenue, funding or patient outcomes are claimed.</p>
          </Chapter>
        </article>
      </div>
      <div className="build-next kc-next"><div><p>More work</p><h2><Link href={`/builds/${next.slug}`}>{next.name}</Link></h2><Link href={`/builds/${next.slug}`} className="hero-primary">Next build</Link><Link href="/builds" className="build-back">All builds</Link></div><Link href={`/builds/${next.slug}`} aria-label={`Read ${next.name}`}><img src={next.image} alt="" width={1024} height={1024} loading="lazy" /></Link></div>
    </main>
    <Footer />
  </div>;
}
