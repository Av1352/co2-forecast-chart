import CO2ForecastChart from "./CO2ForecastChart";

const forecastData = [
  { date: "Jan 2025", value: 412.3 },
  { date: "Feb 2025", value: 408.7 },
  { date: "Mar 2025", value: 415.2 },
  { date: "Apr 2025", value: 421.8 },
  { date: "May 2025", value: 418.4 },
  { date: "Jun 2025", value: 409.6 },
  { date: "Jul 2025", value: 403.1 },
  { date: "Aug 2025", value: 406.9 },
  { date: "Sep 2025", value: 414.5 },
  { date: "Oct 2025", value: 422.7 },
  { date: "Nov 2025", value: 419.3 },
  { date: "Dec 2025", value: 425.1 },
];

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#080d18", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ color: "#f0f9ff", fontSize: "1.8rem", fontWeight: 700, marginBottom: 8 }}>AI Insight Dashboard</h1>
      <p style={{ color: "#64748b", fontSize: "0.9rem", marginBottom: 32 }}>CO2 Emission Forecast · Energy & Climate Intelligence Platform</p>
      <CO2ForecastChart forecastData={forecastData} />
    </div>
  );
}