// Fixed, high-contrast colors make neighboring chart categories easy to tell apart.
export const CHART_COLORS = [
  "#f97316", // orange
  "#38bdf8", // sky
  "#34d399", // emerald
  "#c084fc", // violet
  "#fb7185", // rose
  "#facc15", // yellow
  "#818cf8", // indigo
  "#2dd4bf", // teal
];

export const chartColor = (index) => CHART_COLORS[index % CHART_COLORS.length];
