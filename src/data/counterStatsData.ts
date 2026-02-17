export type CounterStat = {
  id: string;
  value: number;
  suffix: string;
  label: string;
  step?: number;
  decimals?: number;
};

export const stats: CounterStat[] = [
  { id: "providers", value: 2000, suffix: "+", label: "Providers Trust Us" },
  { id: "engagement", value: 85, suffix: "%", label: "Patient Engagement" },
  { id: "outcomes", value: 95, suffix: "%", label: "Superior Clinical Outcomes" },
  {
    id: "security",
    value: 99.9,
    suffix: "%",
    label: "Certified Data Security",
    step: 0.1,
    decimals: 1,
  },
];
