import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function CO2ForecastChart({ forecastData }) {
    const data = {
        labels: forecastData.map((d) => d.date),
        datasets: [
            {
                label: "CO2 Emissions (Mt)",
                data: forecastData.map((d) => d.value),
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59, 130, 246, 0.08)",
                pointBackgroundColor: "#3b82f6",
                pointBorderColor: "#ffffff",
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                fill: true,
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: "CO2 Emission Forecast — 12 Month Projection",
                color: "#f0f9ff",
                font: { size: 15, weight: "600", family: "Inter, sans-serif" },
                padding: { bottom: 20 },
            },
            legend: {
                labels: { color: "#94a3b8", font: { size: 12 } },
            },
            tooltip: {
                backgroundColor: "#0f172a",
                titleColor: "#e2e8f0",
                bodyColor: "#94a3b8",
                borderColor: "#1e3a5f",
                borderWidth: 1,
                padding: 10,
                callbacks: {
                    label: (ctx) => ` ${ctx.parsed.y.toFixed(2)} Mt CO2`,
                },
            },
        },
        scales: {
            x: {
                title: { display: true, text: "Date", color: "#64748b", font: { size: 12 } },
                ticks: { color: "#475569" },
                grid: { color: "#1e293b" },
            },
            y: {
                title: { display: true, text: "CO2 Emissions (Mt)", color: "#64748b", font: { size: 12 } },
                ticks: { color: "#475569" },
                grid: { color: "#1e293b" },
            },
        },
    };

    return (
        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: "24px", maxWidth: 860, margin: "0 auto" }}>
            <Line data={data} options={options} />
        </div>
    );
}