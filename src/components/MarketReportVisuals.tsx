import type { ReactNode } from "react";

// Supplemental illustrations only. All values and qualifications come from the
// adjacent original report passages and tables; the source snapshot is unchanged.
export type ReportVisualKey = "payment" | "funding" | "workforce" | "igr" | "journey" | "margin";

function Sources({ numbers }: { numbers: number[] }) {
  return <span className="mr-visual-sources">{numbers.map(number => <a key={number} href={`#source-${number}`} aria-label={`Source ${number}`}>[{number}]</a>)}</span>;
}

function Figure({ id, title, children, caption }: { id: ReportVisualKey; title: string; children: ReactNode; caption: ReactNode }) {
  return <figure className={`mr-evidence-figure mr-figure-${id}`} aria-labelledby={`mr-visual-${id}`} data-report-visual={id}>
    <h3 id={`mr-visual-${id}`}>{title}</h3>
    {children}
    <figcaption>{caption}</figcaption>
  </figure>;
}

const igr = [
  { place: "Lagos", value: 1769, label: "₦1.769tn" },
  { place: "Rivers", value: 428.42, label: "₦428.42bn" },
  { place: "Enugu", value: 406.77, label: "₦406.77bn" },
  { place: "FCT (Abuja)", value: 356.34, label: "₦356.34bn" },
  { place: "Ogun", value: 252.36, label: "₦252.36bn" },
  { place: "Oyo", value: 103.25, label: "₦103.25bn" },
] as const;

const journey = [
  ["Finding care", "Credentials and availability"],
  ["Appointment", "Someone there at the agreed time"],
  ["Price or insurance", "A clear amount and quick approval"],
  ["Tests", "Samples handled; results returned"],
  ["Medicine", "The right medicine, on time"],
  ["Follow-up", "Next steps and safe escalation"],
] as const;

const margin = [
  ["Delivery & handling", 6, "#9aac97"],
  ["Bad debts", 3, "#c9b897"],
  ["Borrowing costs", 3, "#b1beb4"],
  ["Fixed overhead", 15, "#5c7967"],
  ["Pre-tax result", 3, "#294c3a"],
] as const;

export function MarketReportVisual({ visual }: { visual: ReportVisualKey }) {
  switch (visual) {
    case "payment": return <Figure id={visual} title="How much health spending comes straight from patients?" caption={<>Nigeria’s National Health Accounts. Out-of-pocket spending as a share of all health spending; 58.8% in 2023, 58.3% in 2024. <Sources numbers={[82]} /></>}>
      <div className="mr-payment-head"><strong>58.3<span>%</span></strong><span>of all health spending<br />paid out of pocket in 2024</span></div>
      <div className="mr-payment-track" aria-hidden="true"><span style={{ width:"58.3%" }} /><span style={{ width:"41.7%" }} /></div>
      <div className="mr-payment-legend"><span><i /> Out-of-pocket spending <b>58.3%</b></span><span><i /> All other spending <b>41.7%</b></span></div>
    </Figure>;
    case "funding": return <Figure id={visual} title="Where the startup money goes" caption={<>African unicorn count, one August 2026 tracker; African healthtech funding share, first half of 2026. These are separate measures, not a comparison of funding shares. <Sources numbers={[60,33]} /></>}>
      <div className="mr-funding-grid">
        <div><strong className="mr-visual-big">8<span> of 10</span></strong><span>Fintech companies among African unicorns</span><div className="mr-unicorn-grid" aria-hidden="true">{Array.from({length:10},(_,i)=><i className={i<8?"mr-unicorn-fintech":""} key={i}/>)}</div><div className="mr-unicorn-legend"><span><i /> Fintech</span><span><i /> Other (none in healthcare)</span></div></div>
        <div><strong className="mr-visual-big">1.3<span>%</span></strong><span>Healthtech share of disclosed African startup funding</span><div className="mr-funding-amount">About <b>US$18m</b> in H1 2026</div></div>
      </div>
    </Figure>;
    case "workforce": return <Figure id={visual} title="The gap between training and placement" caption={<>Approximate annual figures for Nigeria’s medical graduates and national housemanship capacity. The gap is a capacity estimate, not a count of doctors who permanently leave the workforce. <Sources numbers={[66]} /></>}>
      <div className="mr-workforce-head"><div><span>Medical graduates / year</span><strong>≈6,000</strong></div><div><span>Housemanship places</span><strong>≈4,000</strong></div></div>
      <div className="mr-workforce-track" aria-hidden="true"><span style={{width:"66.6667%"}}/><span style={{width:"33.3333%"}}/></div>
      <div className="mr-payment-legend mr-workforce-legend"><span><i /> Placement capacity</span><span><i /> Approx. <b>2,000</b> place gap</span></div>
    </Figure>;
    case "igr": return <Figure id={visual} title="Internally generated revenue varies sharply by state" caption={<>Selected states and the FCT, 2025 IGR, NBS figures as reported in September 2026. IGR measures government revenue, not health spending, household affordability or the size of a private healthcare market. Enugu’s IGR was largely non-tax receipts. <Sources numbers={[16]} /></>}>
      <div className="mr-igr-bars">{igr.map(row=><div className="mr-igr-row" key={row.place}><span>{row.place}</span><div className="mr-igr-track" aria-hidden="true"><i style={{width:`${row.value/1769*100}%`}} /></div><strong>{row.label}</strong></div>)}</div>
    </Figure>;
    case "journey": return <Figure id={visual} title="Six handoffs in the patient journey" caption="Illustration of the handoff table above. The selected public reviews identify things to investigate, not measured rates of failure.">
      <ol className="mr-journey-grid">{journey.map(([step,detail],i)=><li key={step}><span className="mr-journey-number">{i+1}</span><div><strong>{step}</strong><span>{detail}</span></div></li>)}</ol>
    </Figure>;
    case "margin": return <Figure id={visual} title="Where ₦30m in product margin goes" caption="Illustrative monthly medicine-distribution scenario from Example A above, not actual company results. ₦3m is the pre-tax result after borrowing costs, equal to 1% of ₦300m monthly sales.">
      <div className="mr-margin-head"><div><span>Product margin at 10%</span><strong>₦30m</strong></div><div><span>Pre-tax result</span><strong>₦3m</strong></div></div>
      <div className="mr-margin-track" aria-hidden="true">{margin.map(([label,value,color])=><i key={label} style={{width:`${value/30*100}%`,background:color}} />)}</div>
      <dl className="mr-margin-legend">{margin.map(([label,value,color])=><div key={label}><dt><i style={{background:color}}/>{label}</dt><dd>₦{value}m</dd></div>)}</dl>
    </Figure>;
  }
}
