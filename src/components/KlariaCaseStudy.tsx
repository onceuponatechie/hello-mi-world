import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowUpRight, ArrowRight, FileText, Globe2, Presentation, Table2 } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/TouchBand";
import { KlariaDeckViewer } from "@/components/KlariaDeckViewer";
import { klariaDeckCover, klariaDeckPath, klariaDeckPdf } from "@/content/klaria-deck";
import { KlariaModel } from "@/components/KlariaModel";
import { SectionContents } from "@/components/SectionContents";
import { healthcareReportPath } from "@/content/healthcare-research";
import type { Build } from "@/content/builds";

const base = "/assets/klaria/";
const report = healthcareReportPath;
const model = "https://docs.google.com/spreadsheets/d/1ttv8eIVzmj3bHPpaqs6X-sFd0G4wdYXlEV_nBsfdAYU/edit?gid=1902583512#gid=1902583512";
const website = "https://klaria-healthcare.vercel.app/";
const deck = klariaDeckPdf;
const chapters = [
  ["brief", "The brief"], ["research", "The market"], ["challenges", "The challenges"], ["strategy", "The entry strategy"],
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

export function KlariaCaseStudy({ build, next }: { build: Build; next: Build }) {
  return <div className="site-base kc-page" id="top" tabIndex={-1}>
    <div className="inner-nav"><Nav /></div>
    <main>
      <header className="kc-hero">
        <nav aria-label="Breadcrumb"><Link href="/builds"><ArrowLeft size={15} aria-hidden="true" /> All builds</Link><span> / </span><span>Klaria</span></nav>
        <div className="kc-hero-grid">
          <div>
            <p className="kc-kicker">Healthcare · Market entry · November 2026</p>
            <h1>{build.name}</h1>
            <p className="kc-standfirst">Nigeria has a huge healthcare problem. But does that make it a good market for a Ghanaian healthcare company? I followed the question from independent research to a service proposal, a working website and the numbers that changed my answer.</p>
            <div className="kc-hero-actions"><a href="#deliverables" className="kc-primary">Explore the deliverables <ArrowDown size={17} aria-hidden="true" /></a><External href={website} className="kc-plain-link">Visit Klaria</External></div>
          </div>
          <div className="kc-hero-image"><img src={klariaDeckCover} alt="Should Klaria enter Nigeria? Market-entry and product strategy presentation cover" width={1600} height={900} fetchPriority="high" /></div>
        </div>
        <dl className="kc-project-meta">
          <div><dt>My role</dt><dd>Research, product strategy, financial modelling, design & development</dd></div>
          <div><dt>Scope</dt><dd>Ghana to Nigeria · Outpatient healthcare · B2B2C</dd></div>
          <div><dt>Outputs</dt><dd>Independent report, 38-slide strategy, 13-tab model, website</dd></div>
        </dl>
      </header>

      <div className="kc-decision-banner">
        <div><p>Where the work landed</p><h2>Fund feasibility, not expansion.</h2><p>Investigate whether Lagos employers will pay for a defined hypertension care service. Commit to the next stage only if the evidence supports it.</p></div>
        <div className="kc-decision-amount"><strong>₦4.52m</strong><span>Month-one spending ceiling, including transfers, subject to verified Ghana cash and costs.</span></div>
      </div>

      <div className="kc-layout">
        <SectionContents entries={chapters} className="kc-toc" label="Case study contents" backToTop />
        <article className="kc-story">
          <Chapter id="brief" title="Why does everyone seem to be building in fintech?">
            <p>That was the question I started with. We talk a lot about how many problems there are to solve in Africa. Healthcare is one of the most obvious. People struggle to afford treatment, clinics struggle to deliver it, and yet so much of our startup activity happens elsewhere. I wanted to understand why.</p>
            <p>I had already developed Klaria as a healthcare brand based in Ghana, so I gave the research a specific business question. What would it take for a multi-specialty clinic network to enter Nigeria, and would the move make sense for the business?</p>
            <p>Klaria had three clinics: two in Accra, one in Kumasi. The six practices covered Family Medicine, Paediatrics, Cardiology, Dentistry, Optometry and Physiotherapy. Its revenue depended heavily on Ghana’s National Health Insurance Scheme (NHIS).</p>
            <div className="kc-business-overview">
              <div><span className="kc-mini-label">Existing network in the client scenario</span><strong className="kc-big-number">3</strong><h3>clinics across Ghana</h3><p>Two in Accra, one in Kumasi. Six outpatient practices.</p></div>
              <figure className="kc-payer"><h3>Modelled revenue by payer</h3><div className="kc-payer-bar" role="img" aria-label="60 percent NHIS, 25 percent private and corporate, 15 percent direct payments"><i/><i/><i/></div><dl><div><dt><i />NHIS</dt><dd>60%</dd></div><div><dt><i />Private & corporate</dt><dd>25%</dd></div><div><dt><i />Direct payments</dt><dd>15%</dd></div></dl><figcaption>Planning assumptions, not audited revenue or verified coverage by practice.</figcaption></figure>
            </div>
            <p>With 60% of modelled revenue coming from NHIS, diversifying its payer mix was a sensible ambition. But Klaria already had patients, staff and bills at home. Every cedi spent in Nigeria was money it could have used to improve its Ghana operations or open a fourth clinic. That gave me a much harder question than simply finding a new market.</p>
            <div className="kc-question"><span>The question I needed to answer</span><p>Could Klaria serve a real need in Nigeria, get paid for it repeatedly and grow without putting its existing business at risk?</p></div>
          </Chapter>

          <Chapter id="research" title="A country that needs care, but struggles to pay for it.">
            <p>Before recommending anything for Klaria, I needed to understand the healthcare economy itself. I read public spending and insurance data, academic studies, company disclosures, failed healthtech businesses and customer reviews. I wanted to know who was actually paying, how care was delivered and where companies were making money.</p>
            <p>What stood out was the distance between someone’s need for healthcare and their ability to do anything about it. A patient can have every reason to see a doctor and still postpone the visit because the money isn’t there.</p>
            <div className="kc-evidence">
              <article><strong>58.3%</strong><h3>of health expenditure paid out of pocket in 2024</h3><p>National Health Accounts. WHO-based estimates use a different series; this is not the proportion of Nigerians able to afford private care.</p><Source href="https://gazettengr.com/out-of-pocket-health-spending-in-nigeria-fell-to-58-3-in-2024-report/">National Health Accounts reporting</Source></article>
              <article><strong>59%</strong><h3>of households with unmet care needs cited cost</h3><p>UNICEF/NBS survey, Dec 2024 to Jan 2025. High need does not guarantee recurring paying demand.</p><Source href="https://www.unicef.org/nigeria/reports/nigeria-mics-plus">UNICEF / NBS</Source></article>
              <article><strong>29.9%</strong><h3>rated good for medicine readiness in one study</h3><p>Among 204 selected primary facilities in six states; 34.8% rated good for equipment readiness. A sample, not a national rate.</p><Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13660913/">PLOS ONE, 2026</Source></article>
            </div>
            <p>These numbers describe different things, but they point to the same uncomfortable reality. There is enormous need; there is no guarantee it translates into dependable revenue. And being able to pay for care does not guarantee the medicine, equipment or clinician will be available when it is needed.</p>
            <div className="kc-report-callout"><FileText size={27} strokeWidth={1.5} aria-hidden="true" /><div><h3>Nigeria’s Healthcare Market: Is There a Genuinely Attractive Business Opportunity?</h3><p>This is the independent report behind the strategy, and it goes well beyond Klaria: business models, failures, trust, imports, insurance, regulation and the economics of delivering care. Read the evidence and working notes in full in my Research Vault.</p><Link href={report} className="kc-text-link">Read the full research report <ArrowRight size={16} aria-hidden="true" /></Link></div></div>
          </Chapter>

          <Chapter id="challenges" title="Three problems a new clinic or an app would not solve.">
            <p>It would have been easy to turn that research into a pitch for a Nigerian clinic, a subscription or a doctor chat app. But none of those ideas answered the questions that kept coming up.</p>
            <div className="kc-challenges">
              <div><span>01</span><div><h3>Who pays for the second visit?</h3><p>Someone managing a long-term condition needs repeat care. One affordable consultation tells us nothing about whether they can keep paying. An employer or insurer may be the buyer, even though the employee is the patient.</p></div></div>
              <div><span>02</span><div><h3>Who makes sure the care actually happens?</h3><p>Software can coordinate a visit, but medication, a competent clinician and safe follow-up still have to exist. The facility-readiness findings made me unwilling to treat a list of partner clinics as proof of capacity.</p></div></div>
              <div><span>03</span><div><h3>How much can Klaria risk?</h3><p>Delayed reimbursement, staffing and compliance costs do not disappear at the border. A test had to be designed around the cash and people Klaria already needed in Ghana.</p></div></div>
            </div>
            <p>Those became the constraints for the market-entry strategy. Rather than begin with a product and search for a market, I wanted to find a funded need Klaria could serve through capabilities it already understood.</p>
          </Chapter>

          <Chapter id="strategy" title="Start with a buyer, not a building.">
            <p>I looked at four practical ways Klaria could spend its next cedi. A new facility would be capital-intensive, while buying an operator would bring even more uncertainty. Clinic management and specialist services were worth examining, but I needed an option where demand, delivery and price could be tested before making a commitment difficult to reverse.</p>
            <p>Ghanaian healthtech company mPharma offered a useful example: it reported working with more than 80 Nigerian hospitals and pharmacies in 2020 before acquiring a majority stake in HealthPlus in 2022. <Link href={report+"#section-4"} className="kc-inline-link">See the cross-border examples in the report.</Link> The sequence mattered more to me than the acquisition. Klaria could use local partnerships to learn before it took on ownership.</p>
            <div className="kc-options" role="list" aria-label="Entry options considered">
              <div role="listitem" className="kc-option-chosen"><span>First to investigate</span><h3>Employer-funded outpatient care</h3><p>Relevant clinical capabilities, a defined buyer, a relatively contained test.</p><ArrowDownRight size={22} aria-hidden="true" /></div>
              <div role="listitem"><span>Alternative</span><h3>Clinic management</h3><p>Manage existing facilities for a fee. Contracting and operating fit still need testing.</p></div>
              <div role="listitem"><span>Alternative</span><h3>Specialist services</h3><p>Bring selected practices to local clinics. Capacity, tariffs and demand vary.</p></div>
              <div role="listitem"><span>Home-market comparator</span><h3>A fourth Ghana clinic</h3><p>Familiar operating environment, but substantial opening and working capital costs.</p></div>
            </div>
            <h3 className="kc-subheading">Why hypertension, why employers, why Lagos?</h3>
            <p>Hypertension kept coming up in the research because it needs continuous care, not just a single visit. The <Link href={klariaDeckPath+"#slide-14"} className="kc-inline-link">strategy deck</Link> cites a pooled prevalence of 27.6% among Nigerian bank workers. Klaria already had Family Medicine and Cardiology, so this was a need it could investigate without inventing an entirely new clinical capability.</p>
            <p>The potential customer was a large employer in one part of Lagos, initially a bank. The employee would receive care, the employer would pay for agreed services, and licensed local clinics would deliver it. I chose banks as the first buyers to investigate because of formal benefits and relevant workforce evidence, not because I had established that they would buy. Industrial and logistics employers were the next segment to examine.</p>
            <figure className="kc-funnel"><div className="kc-funnel-head"><h3>How a workforce narrows to an active care cohort</h3><span>Illustrative assumptions per 1,000 reachable staff</span></div><div className="kc-funnel-steps">{[["Have hypertension",250],["Diagnosed",125],["Need extra support",63],["Enrol",38],["Remain active",32]].map(([label,value])=><div key={label}><span>{label}</span><div className="kc-funnel-track"><i style={{width:`${Number(value)/250*100}%`}}/></div><strong>{value}</strong></div>)}</div><div className="kc-funnel-result"><strong>212</strong><span>Modelled active members across two employers with 3,334 reachable staff each.</span></div><figcaption>Illustrative funnel from the strategy model. The conversion and retention assumptions require testing with actual employers.</figcaption></figure>
            <p>Even with thousands of staff, the addressable group became much smaller once I allowed for eligibility, diagnosis, extra support, enrolment and retention. The model assumed 212 active members across two employers. The task now was to design a service those people could actually use.</p>
            <KlariaDeckViewer />
          </Chapter>

          <Chapter id="product" title="The product was the care, not the app.">
            <p>I called the proposal Klaria Care Programmes. Instead of a general-purpose healthcare platform, it would be a defined continuing-care service for employees with hypertension, delivered through licensed Nigerian clinics. The employer would pay a monthly programme fee plus agreed activity charges for care actually delivered.</p>
            <p>Klaria would coordinate enrolment, follow-up and aggregate reporting for employers. Licensed clinicians would make clinical decisions. The practical question was whether the people, partners and systems could deliver the service reliably.</p>
            <figure className="kc-workflow"><h3>The proposed care workflow</h3><ol>{[["Enrol","Eligibility, funding & consent"],["Assess","Clinician sets the plan"],["Deliver","Agreed care"],["Monitor","Follow up missed care"],["Review","Clinician reassesses"]].map(([label,detail],i)=><li key={label}><span>{i+1}</span><h4>{label}</h4><p>{detail}</p></li>)}</ol><figcaption>Build and validate the operational workflow with approved tools first. A dedicated platform can follow once the service works.</figcaption></figure>
            <p>The public reviews I studied gave me a clearer picture of what could go wrong between appointments. Someone might be told a medicine had been delivered when it had not arrived, or spend time trying to find a provider who would accept a referral. These were selected reviews, not evidence of how frequently each failure happens. Still, each raised a useful product question: what would have to be true to prevent that experience?</p>
            <dl className="kc-requirements">
              { [["Medicine delivery unconfirmed","Verify patient receipt"],["Failed provider handoffs","Confirm partner acceptance"],["Fragmented support","Assign a named coordinator"],["Interrupted digital access","Provide a staffed recovery channel"]].map(([issue,requirement])=><div key={issue}><dt>{issue}</dt><ArrowRight size={16} aria-hidden="true" /><dd>{requirement}</dd></div>) }
            </dl>
            <h3 className="kc-subheading">What this meant for the website</h3>
            <p>The market-entry recommendation was for Nigeria, but the website was for Klaria as a whole. I already had the brand identity and its six-practice Ghanaian network to work with. The website needed to serve the whole brand while making it obvious what care was available, where people could find it and what the next step looked like.</p>
            <p>I kept the visual identity and worked through the journeys from a patient’s point of view: learning about a practice, finding a nearby clinic, choosing a visit preference and getting help when something is unclear.</p>
            <figure className="kc-site-showcase kc-gallery-hero">
              <div className="kc-browser"><div className="kc-browser-bar"><i/><i/><i/><span>klaria-healthcare.vercel.app</span></div><a href={website} target="_blank" rel="noreferrer"><img src={base+"website-home.webp"} alt="Klaria homepage hero with the Better care, reimagined for you headline, a doctor and patient, and a plan your visit button" width={1440} height={950} loading="lazy" /></a></div>
              <figcaption><strong>The first impression.</strong> The homepage introduces the brand and gives visitors two clear ways to get started: plan a visit or find a clinic.</figcaption>
            </figure>
            <div className="kc-screen-pair kc-gallery">
              <figure><a href={website+"services?practice=fam"} target="_blank" rel="noreferrer"><img src={base+"website-service.webp"} alt="Klaria’s six-practice directory, with the Family Medicine consultation and practice navigation" width={1360} height={900} loading="lazy" /></a><figcaption><strong>Find the right care.</strong> Six practices, with their own scope, photography and visit guidance.</figcaption></figure>
              <figure><a href={website+"locations"} target="_blank" rel="noreferrer"><img src={base+"website-locations.webp"} alt="Klaria’s locations page with clinic reception and the Ghana network" width={1360} height={900} loading="lazy" /></a><figcaption><strong>Make location clear.</strong> Three clinics across Accra and Kumasi, with details before the patient travels.</figcaption></figure>
            </div>
            <p>In a market where WhatsApp and conversation are so familiar, a booking button alone felt insufficient. I built a conversational care desk for general enquiries and navigation, and a route for someone who would prefer to speak with reception. The interface supports contextual follow-up and helps the visitor take the next step.</p>
            <figure className="kc-site-showcase kc-gallery-chat">
              <div className="kc-browser"><div className="kc-browser-bar"><i/><i/><i/><span>klaria-healthcare.vercel.app/contact</span></div><img src={base+"website-chat.webp"} alt="Klaria virtual receptionist answering a clinic-location question over the visit planning page" width={1360} height={900} loading="lazy" /></div>
              <figcaption><strong>The care desk.</strong> A conversation about clinic locations, with links to help the visitor continue. General enquiries only; no clinical advice.</figcaption>
            </figure>
            <p>I also wanted the experience to hold up when people reached the bottom of a page or took a wrong turn. The homepage ends with a visit planner rather than another generic contact link. And a missing page still gives someone a useful way forward.</p>
            <div className="kc-gallery-finish">
              <figure><a href={website} target="_blank" rel="noreferrer"><img src={base+"website-end-form.webp"} alt="The homepage visit planning form just before the footer, with clinic and practice preferences" width={1152} height={638} loading="lazy" /></a><figcaption><strong>A useful end to the homepage.</strong> Select a clinic, practice, date and preferred time; nothing is silently booked.</figcaption></figure>
              <figure><a href={website+"this-page-took-a-sick-day"} target="_blank" rel="noreferrer"><img src={base+"website-not-found.webp"} alt="Klaria’s custom 404 page saying This page took a sick day, with links home and to plan a visit" width={1360} height={900} loading="lazy" /></a><figcaption><strong>Even the wrong turn stays on brand.</strong> A friendly 404 with two useful recovery actions.</figcaption></figure>
            </div>
            <p className="kc-website-limit">The website demonstrates the patient journey. The care desk is for general enquiries; appointment inventory and human reception are not connected to real clinic staff. The proposed Nigerian programme would still need its own operational approvals and clinical systems.</p>
            <External href={website} className="kc-text-link">Explore the live website</External>
          </Chapter>

          <Chapter id="economics" title="Then I put a price on the idea.">
            <p>Up to this point, the proposed service sounded sensible. There was a documented need, a possible institutional buyer and a way of starting without opening a clinic. But I still had to answer the question I had started with: could Klaria make it work as a business?</p>
            <p>I built a 13-tab financial model. I began with the Ghanaian business rather than an optimistic Nigeria revenue target, including its six practices, delayed collections and cash reserves. Then I modelled entry costs, partners, enrolment, staffing, pricing, currency exposure and financing. The first plan had estimated a break-even of around 250 active members. With the more complete model, that number nearly quadrupled.</p>
            <div className="kc-contrast"><div><span>The first plan</span><strong>250</strong><p>members to break even, under early cost assumptions.</p></div><ArrowRight size={22} aria-hidden="true" /><div><span>The revised base model</span><strong>900</strong><p>members to break even at the proposed ₦700k employer fee.</p></div></div>
            <p>The problem was not a small rounding error. Even a lean team needed people, clinical oversight, compliance, workspace and cross-border support. Under the base assumptions, monthly operating costs at the start of care reached ₦4.73m. At the original price, two employers and 212 active members would leave an opening monthly loss of about ₦2.54m. The team could support about 300 members, nowhere near the 900 it would need to break even.</p>
            <KlariaModel />
            <h3 className="kc-subheading">Could a different price rescue it?</h3>
            <p>I tested a monthly fee of ₦2.55m per employer instead of ₦700k, plus activity charges for care delivered. At 106 active members per employer, the monthly bill would reach ₦3.61m. That improved the model, but a spreadsheet cannot tell me whether a bank would agree to pay that price.</p>
            <p>There was a second problem. Even after repricing, the full subsidiary test could expose Klaria to ₦51.31m against a proposed board risk limit of ₦12.43m. A more profitable month would not pay for the money needed to reach it.</p>
            <div className="kc-cash-comparison">
              <h3>What Ghana can afford to put at risk</h3>
              <div className="kc-cash-row"><span>Modelled unrestricted cash</span><strong>GH¢2.10m</strong></div>
              <div className="kc-cash-row"><span>Protected cash and commitments</span><strong>GH¢1.92m</strong></div>
              <div className="kc-cash-row"><span>Discretionary cash</span><strong>GH¢178.4k</strong></div>
              <div className="kc-cash-row emph"><span>Proposed board risk limit (60% of discretionary cash)</span><strong>GH¢107k</strong></div>
              <p>After protecting cash for the existing Ghana business, the proposed risk limit was only GH¢107k. The fourth Ghana clinic required GH¢1.62m in peak funding, so it failed the same affordability test. Under the assumptions, only the first month of Nigeria feasibility fit.</p>
            </div>
            <p>I tested partnership, debt, equity and co-funding rather than pretending the first structure was the only option. But the buyer, viable fee and amount of money Klaria could safely risk were still unresolved. At this point I could no longer recommend expansion, even if the market was genuinely worth investigating.</p>
            <External href={model} className="kc-text-link">Open the full financial model</External>
          </Chapter>

          <Chapter id="recommendation" title="My answer: not yet, but investigate it properly.">
            <p>I began looking for a case for Klaria to enter Nigeria. I ended up recommending a much smaller commitment: a month of feasibility, capped at ₦4.52m including transfers, subject to verified Ghana cash and actual costs.</p>
            <p>It would buy one month to learn whether employers would pay a viable price, whether local delivery was possible and what it might actually cost. It is not a decision to open a clinic, create a subsidiary or start treating patients. If those answers are not convincing, Klaria should stop and protect the business it already has.</p>
            <div className="kc-roadmap">
              <div className="kc-roadmap-first"><span>Month 1 · Recommended</span><h3>Feasibility</h3><strong>₦4.52m</strong><p>Test buyer willingness to pay, verify Ghana cash, obtain a written legal opinion and check the costs of continuing.</p></div>
              <div><span>Months 2–3 · Conditional</span><h3>Commercial diligence</h3><strong>₦24.46m additional</strong><p>Assess six sites, clear at least two providers and secure a paid conditional buyer contract. Ceiling includes transfers.</p></div>
              <div><span>Months 4–12 · Conditional</span><h3>Controlled clinical test</h3><strong>Separate approval</strong><p>Care can start only when all seven readiness gates are cleared and the service is funded at viable terms.</p></div>
            </div>
            <div className="kc-gates"><h3>Seven gates before care starts</h3><ul>{["Verified Ghana accounts","Lawful contracting and billing route","First paid contract","Two cleared clinical partners","Verified delivery costs","Confirmed buyer value","Written board loss limit"].map(gate=><li key={gate}>{gate}</li>)}</ul><p>Stop or revise if month one produces no viable funded route or credible price signal. Stop at day 90 without a paid contract, and at any time for material unresolved safety or privacy risks, a payment breach or the agreed loss cap. If care has begun, arrange a safe clinical handover.</p></div>
            <figure className="kc-slide-sample"><img src={base+"slide-gates.webp"} alt="Strategy deck slide outlining seven readiness gates, stop triggers and clinical renewal checks" width={960} height={540} loading="lazy" /><figcaption>From the strategy deck: the conditions for starting and stopping care.</figcaption></figure>
          </Chapter>

          <Chapter id="deliverables" title="The work, in full.">
            <p>I kept each deliverable separate because they answer different questions. The independent report is useful even if you have never heard of Klaria. The deck explains how I applied it to one business. The model lets you challenge my assumptions, and the site lets you experience the brand.</p>
            <div className="kc-deliverables">
              <article><div className="kc-deliverable-visual kc-report-visual"><FileText size={38} strokeWidth={1.45} aria-hidden="true"/><div><span>Independent market research</span><h3>Nigeria’s Healthcare Market</h3><p>Is there a genuinely attractive business opportunity?</p></div><div className="kc-report-lines" aria-hidden="true"><i/><i/><i/><i/></div></div><div className="kc-deliverable-copy"><span><FileText size={15} aria-hidden="true"/> Research report</span><h3>Market intelligence</h3><p>Market structure, economics, customer behaviour, opportunities, failures and source notes.</p><Link href={report} className="kc-text-link">Read report <ArrowRight size={16} aria-hidden="true" /></Link></div></article>
              <article><div className="kc-deliverable-visual"><img src={klariaDeckCover} alt="Cover of the 38-slide Klaria strategy presentation" width={1600} height={900} loading="lazy" /></div><div className="kc-deliverable-copy"><span><Presentation size={15} aria-hidden="true"/> 38 slides · Presentation</span><h3>Market-entry & product strategy</h3><p>A board-ready argument, from the opportunity to the commercial model and recommendation.</p><Link href={klariaDeckPath} className="kc-text-link">View strategy deck <ArrowRight size={16} aria-hidden="true" /></Link><a href={deck} download className="kc-download">Download PDF ↓</a></div></article>
              <article><div className="kc-deliverable-visual kc-sheet-visual"><div className="kc-sheet-head"><Table2 size={20} aria-hidden="true"/><span>Financial &amp; investment model</span></div><p>Start here · In use (base)</p><table aria-label="Selected model outputs"><tbody>{[["Diligence before transfers","₦28.40m"],["Active members at full enrolment","212"],["Peak operating cash need","₦71.71m"],["Money at risk","₦75.64m"],["Proposed board risk limit","₦12.43m"]].map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div><div className="kc-deliverable-copy"><span><Table2 size={15} aria-hidden="true"/> 13 tabs · Google Sheets</span><h3>Financial & investment model</h3><p>Editable assumptions, Ghana and Nigeria economics, scenario analysis, break-even, checks and financing.</p><External href={model} className="kc-text-link">Explore the spreadsheet</External></div></article>
              <article><div className="kc-deliverable-visual"><img src={base+"website-home.webp"} alt="Klaria Healthcare homepage hero with its Better care, reimagined for you headline" width={1440} height={950} loading="lazy" /></div><div className="kc-deliverable-copy"><span><Globe2 size={15} aria-hidden="true"/> Working website</span><h3>Klaria Healthcare</h3><p>Responsive brand experience, services, locations, visit planning and conversational care desk.</p><External href={website} className="kc-text-link">Visit the website</External></div></article>
            </div>
            <aside className="kc-reflection"><h3>What I took from this build</h3><p>I started this project wondering why more people were not building in healthcare. I finished it with a much better appreciation for what healthcare builders have to get right. A brilliant interface is useful, but it does not fix an unpaid claim, a missing medicine or a service that loses money on every month of care. The most valuable thing I built in this project was not a website or a model. It was a decision I could explain, defend and change when the evidence required it.</p></aside>
            <p className="kc-method-note"><strong>Scope and evidence.</strong> Self-initiated research and product work using a modelled healthcare client scenario. The market research draws on published studies, official reports, competitor offers and selected public reviews, not primary interviews. The Ghana accounts, employer funnel, prices and costs are planning assumptions, not verified client records. The website is a working prototype; its sample reviews, clinical profiles, booking and care-desk flows are illustrative. No live clinical programme, revenue, funding or patient outcomes are claimed.</p>
          </Chapter>
        </article>
      </div>
      <div className="build-next kc-next"><div><p>More work</p><h2><Link href={`/builds/${next.slug}`}>{next.name}</Link></h2><Link href={`/builds/${next.slug}`} className="hero-primary">Next build</Link><Link href="/builds" className="build-back">All builds</Link></div><Link href={`/builds/${next.slug}`} aria-label={`Read ${next.name}`}><img src={next.image} alt="" width={1024} height={1024} loading="lazy" /></Link></div>
    </main>
    <Footer />
  </div>;
}
