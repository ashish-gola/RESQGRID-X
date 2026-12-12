export const kpis = [
  { label: "Infrastructure assets", value: "1,284", change: "+24 this month", color: "#38bdf8", icon: "assets" },
  { label: "Active incidents", value: "47", change: "12 require attention", color: "#f59e0b", icon: "incident" },
  { label: "High-risk assets", value: "18", change: "+3 from last week", color: "#ef4444", icon: "risk" },
  { label: "Pending verifications", value: "9", change: "Due in 48 hours", color: "#6366f1", icon: "verify" },
  { label: "Recurring failures", value: "32", change: "-8% trend", color: "#22c55e", icon: "repeat" },
  { label: "Maintenance budget", value: "$4.8M", change: "68% allocated", color: "#a78bfa", icon: "budget" },
];

export const assets = [
  { id: "RD-2048", name: "Riverside Avenue", category: "Road", condition: "Fair", risk: "High", location: "North District", incidents: 7 },
  { id: "DR-0712", name: "Central Drain D-12", category: "Drainage", condition: "Poor", risk: "Critical", location: "Market Ward", incidents: 11 },
  { id: "BR-0134", name: "North Creek Bridge", category: "Bridge", condition: "Good", risk: "Moderate", location: "North District", incidents: 3 },
  { id: "WL-0881", name: "Main Pipeline 881", category: "Water", condition: "Fair", risk: "High", location: "Old Town", incidents: 6 },
  { id: "SL-0419", name: "Market Street Lights", category: "Streetlight", condition: "Good", risk: "Low", location: "Market Ward", incidents: 2 },
];

export const trend = [
  { month: "Jan", incidents: 52, repairs: 44 }, { month: "Feb", incidents: 48, repairs: 41 },
  { month: "Mar", incidents: 61, repairs: 48 }, { month: "Apr", incidents: 55, repairs: 50 },
  { month: "May", incidents: 43, repairs: 46 }, { month: "Jun", incidents: 38, repairs: 42 },
  { month: "Jul", incidents: 47, repairs: 45 },
];
