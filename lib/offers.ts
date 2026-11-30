export type Offer = {
  id: string;
  name: string;
  priceLabel: string;
  note?: string;
  url: string;
};

export const offers: Offer[] = [
  {
    id: "custom-content-engine",
    name: "Custom Content Engine",
    priceLabel: "Setup only, $1,500 one-time",
    url: "https://book.stripe.com/fZufZj9lH73SfORgh8es008",
  },
  {
    id: "evidenceos-agent-qa-audit",
    name: "EvidenceOS Agent QA & Reliability Audit",
    priceLabel: "50% deposit, $1,250",
    note: "Full scope is $2,500. A scope agreement is required first.",
    url: "https://buy.stripe.com/dRm6oJgO9fAo7il5Cues02e",
  },
  {
    id: "prospectpilot-assisted-pilot",
    name: "ProspectPilot Assisted Pilot",
    priceLabel: "$2,500 one-time",
    url: "https://buy.stripe.com/eVqdRbfK53RG4695Cues026",
  },
  {
    id: "hostgraph-margin-leak-monitor",
    name: "HostGraph Margin Leak Monitor",
    priceLabel: "$299 setup, then $199/month",
    url: "https://buy.stripe.com/3cI14pbtP3RG3254yqes00o",
  },
  {
    id: "bid-radar",
    name: "Bid Radar",
    priceLabel: "$799/month",
    note: "State/territory tier.",
    url: "https://buy.stripe.com/dRm14p69v3RGbyB8OGes005",
  },
  {
    id: "payoutlens-reconciliation-pilot",
    name: "PayoutLens Reconciliation Pilot",
    priceLabel: "$350 one-time",
    url: "https://buy.stripe.com/cNi4gBapLdsg5ad1mees01g",
  },
];
