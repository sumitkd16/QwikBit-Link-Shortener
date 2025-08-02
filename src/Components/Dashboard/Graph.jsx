import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Legend,
    Tooltip,
    Filler,
} from "chart.js";

ChartJS.register(
    BarElement,
    CategoryScale,
    LinearScale,
    Legend,
    Tooltip,
    Filler
);

const Graph = ({ graphData }) => {
    // Safe extraction
    const labels = Array.isArray(graphData)
        ? graphData.map((item) => item.clickDate)
        : [];
    const counts = Array.isArray(graphData)
        ? graphData.map((item) => item.count)
        : [];

    // Dynamic Y-axis ceiling
    const maxCount = Math.max(...counts, 1);
    const suggestedMax = Math.ceil(maxCount * 1.25); // 25 % head-room

    // Gradient fill
    const createGradient = (ctx, chartArea) => {
        const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
        gradient.addColorStop(0, "rgba(16, 185, 129, 0.3)");   // teal-500
        gradient.addColorStop(0.6, "rgba(14, 165, 233, 0.55)"); // cyan-500
        gradient.addColorStop(1, "rgba(6, 182, 212, 0.8)");     // cyan-400
        return gradient;
    };

    const data = {
        labels: labels.length ? labels : ["No Data"],
        datasets: [
            {
                label: "Total Clicks",
                data: counts.length ? counts : [0],
                backgroundColor: (context) => {
                    const { ctx, chartArea } = context.chart;
                    return chartArea ? createGradient(ctx, chartArea) : "rgba(16,185,129,0.2)";
                },
                borderColor: "rgba(14, 165, 233, 0.7)",
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
                barThickness: 20,
                categoryPercentage: 0.75,
                barPercentage: 0.9,
            },
        ],
    };

    const options = {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: "#e2e8f0",
                    font: { family: "Inter", size: 12 },
                },
            },
            tooltip: {
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                titleColor: "#a5f3fc",
                bodyColor: "#f1f5f9",
                borderColor: "rgba(20, 184, 166, 0.4)",
                borderWidth: 1,
                cornerRadius: 6,
                displayColors: false,
                titleFont: { family: "Inter", weight: "bold" },
                bodyFont: { family: "Inter" },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                suggestedMax,
                ticks: {
                    color: "#94a3b8",
                    font: { family: "Inter", size: 11 },
                    callback: (value) => (Number.isInteger(value) ? value : ""),
                },
                grid: {
                    color: "rgba(255, 255, 255, 0.05)",
                    borderDash: [4, 4],
                    drawBorder: false,
                },
                title: {
                    display: true,
                    text: "Number of Clicks",
                    color: "#e2e8f0",
                    font: { family: "Inter", size: 12, weight: "600" },
                },
            },
            x: {
                ticks: {
                    color: "#94a3b8",
                    font: { family: "Inter", size: 11 },
                },
                grid: {
                    color: "rgba(255, 255, 255, 0.03)",
                    drawBorder: false,
                },
                title: {
                    display: true,
                    text: "Date",
                    color: "#e2e8f0",
                    font: { family: "Inter", size: 12, weight: "600" },
                },
            },
        },
        interaction: { intersect: false, mode: "index" },
        animation: { duration: 1200, easing: "easeOutQuart" },
    };

    return (
        <div className="w-full h-full text-gray-100">
            <Bar data={data} options={options} />
        </div>
    );
};

export default Graph;