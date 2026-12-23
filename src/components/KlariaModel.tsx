"use client";

import { useState } from "react";

// Rounded display values from the 29 November 2026 scenario snapshot on Start here.
// The underlying editable workbook contains the exact calculations and assumptions.
const scenarios = [
  { name: "Lean", members: 270, capacity: 300, breakEven: 598, fee: "₦700k", costs: "₦3.69m", risk: 41.504072, cash: "₦40.50m", note: "Even with faster enrolment and lower costs, the proposed price requires nearly twice the team’s assumed capacity." },
  { name: "Base", members: 212, capacity: 300, breakEven: 900, fee: "₦700k", costs: "₦4.73m", risk: 75.638510, cash: "₦71.71m", note: "At the original fee, the team would need 900 active members to cover costs. Its assumed capacity is 300." },
  { name: "Stress", members: 130, capacity: 300, breakEven: 2197, fee: "₦700k", costs: "₦6.40m", risk: 130.044952, cash: "₦117.33m", note: "Later contracts, higher costs and weaker retention amplify the cash exposure." },
  { name: "Base, repriced", members: 212, capacity: 300, breakEven: null, fee: "₦2.55m", costs: "₦4.73m", risk: 51.309307, cash: "₦45.60m", note: "Two repriced contract fees cover first-care-month fixed costs, but the full test still exceeds the proposed risk limit." },
] as const;
const riskLimit = 12.434376;

export function KlariaModel() {
  const [selected, setSelected] = useState(1);
  const s = scenarios[selected];
  return (
    <figure className="kc-model">
      <div className="kc-model-header">
        <div><p className="kc-mini-label">Scenario explorer</p><h3>What changes when the assumptions change?</h3></div>
        <span>Subsidiary route · Nov 2026 snapshot</span>
      </div>
      <div className="kc-scenario-tabs" role="group" aria-label="Choose a financial scenario">
        {scenarios.map((scenario, i) => <button type="button" key={scenario.name} aria-pressed={selected === i} onClick={() => setSelected(i)}>{scenario.name}</button>)}
      </div>
      <div className="kc-model-body" aria-live="polite">
        <dl className="kc-model-stats">
          <div><dt>Fee per employer / month</dt><dd>{s.fee}</dd></div>
          <div><dt>First care month costs</dt><dd>{s.costs}</dd></div>
          <div><dt>Peak operating cash need</dt><dd>{s.cash}</dd></div>
        </dl>
        <div className="kc-model-charts">
          <div className="kc-chart-group">
            <h4>Members vs. team capacity</h4>
            {[{ label: "Active at full enrolment", value: s.members, cls: "kc-bar-dark" }, {label: "Assumed capacity", value: s.capacity, cls: "kc-bar-light"}, {label: "Members to break even", value: s.breakEven, cls: "kc-bar-accent"}].map(item => (
              <div className="kc-chart-row" key={item.label}><div><span>{item.label}</span><strong>{item.value === null ? "Fees cover costs" : item.value.toLocaleString("en-NG")}</strong></div><div className="kc-track"><i className={item.cls} style={{ width: item.value === null ? 0 : `${item.value / Math.max(300,s.breakEven ?? 300) * 100}%` }} /></div></div>
            ))}
          </div>
          <div className="kc-chart-group kc-risk-group">
            <h4>Money at risk vs. proposed board limit</h4>
            {[{label:"Money at risk",value:s.risk,cls:"kc-bar-accent"},{label:"Board risk limit",value:riskLimit,cls:"kc-bar-dark"}].map(item=><div className="kc-chart-row" key={item.label}><div><span>{item.label}</span><strong>₦{item.value.toFixed(2)}m</strong></div><div className="kc-track"><i className={item.cls} style={{width:`${item.value/Math.max(s.risk,riskLimit)*100}%`}} /></div></div>)}
            <p className="kc-risk-note">₦{(s.risk-riskLimit).toFixed(2)}m over the proposed limit</p>
          </div>
        </div>
        <p className="kc-chart-interpretation">{s.note}</p>
      </div>
      <figcaption>Scenario outputs from the financial model, not forecasts of actual trading. The fee excludes activity charges. Break-even uses first-care-month costs. The repriced case assumes both contracts pay.</figcaption>
    </figure>
  );
}
