// The slides are rendered directly from the approved 38-page PDF, not recreated.
export const klariaDeckPath = "/builds/klaria/deck";
export const klariaDeckPdf = "/assets/klaria/strategy-deck.pdf";
export const klariaDeckPreviewCount = 19;
export const klariaDeckTitles = [
  "Should Klaria enter Nigeria?",
  "Approve one month of feasibility",
  "Klaria has a business to protect",
  "Grow beyond one payer and one country",
  "A fourth clinic in Ghana sets the bar",
  "Four questions guided the investigation",
  "Nigeria is worth investigating",
  "Start in one part of Lagos",
  "mPharma built a presence before buying a business",
  "Four ways to spend the next cedi",
  "Employer-funded care is the first test",
  "Know who pays before building the product",
  "Start with one clinical need",
  "Hypertension is a documented need",
  "Organised care improved blood-pressure control in Nigerian clinics",
  "Reachable staff narrow to a paying cohort",
  "Klaria has to beat the employer’s current plan",
  "Start with cross-border employers",
  "The hypothesis",
  "Klaria Care Programmes",
  "Care breaks down between appointments, too",
  "Make the next visit as dependable as the first",
  "Build the workflow before the software",
  "Month one must answer three questions",
  "Charge for a defined service",
  "A lean service still costs ₦4.73m",
  "At ₦700k, the service can’t pay for itself",
  "Would a bank pay this much?",
  "How much cash would the full test need?",
  "Even a better price leaves the full test unaffordable",
  "Partnership cuts the funding requirement",
  "Klaria’s cash sets the pace",
  "The fourth clinic fails the same cash test",
  "Outside funding would still require a viable service",
  "Klaria stays accountable for the service",
  "Each stage needs its own approval",
  "When can Klaria start or stop care?",
  "Approve one month of feasibility",
] as const;

export function klariaSlideSrc(index: number) {
  return `/assets/klaria/deck/slide-${String(index + 1).padStart(2, "0")}.webp`;
}

export const klariaDeckCover = klariaSlideSrc(0);
