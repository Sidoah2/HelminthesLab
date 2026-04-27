export const labData = {
  anemiaLevels: [
    { level: "Normal", pcv: "> 30%", famacha: 1, score: 0 },
    { level: "Mild", pcv: "25-30%", famacha: 2, score: 1 },
    { level: "Moderate", pcv: "20-25%", famacha: 3, score: 2 },
    { level: "Severe", pcv: "15-20%", famacha: 4, score: 4 },
    { level: "Critical", pcv: "< 15%", famacha: 5, score: 6 }
  ],
  epgThresholds: [
    { range: "0 - 500", risk: "Low", action: "Monitor" },
    { range: "500 - 1500", risk: "Moderate", action: "Selective Treatment" },
    { range: "1500 - 3000", risk: "High", action: "Immediate Treatment" },
    { range: "> 3000", risk: "Critical", action: "Emergency Intervention" }
  ]
};
