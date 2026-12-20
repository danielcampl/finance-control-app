import { useMemo, useState } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    LineElement,
    PointElement,
    Filler,
} from "chart.js";

import { getColors, withAlpha } from "styles/theme";
import { useTheme } from "features/theme/useTheme";
import { formatBRL } from "lib/format";
import { PERIODS, buildBuckets } from "features/charts/buildBuckets";

ChartJS.register(Tooltip, Legend, CategoryScale, LinearScale, LineElement, PointElement, Filler);

// Degradê vertical da cor da linha até transparente (área abaixo da linha)
const areaGradient = (color) => (context) => {
    const { ctx, chartArea } = context.chart;
    if (!chartArea) return "transparent";
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, withAlpha(color, 0.35));
    gradient.addColorStop(1, withAlpha(color, 0));
    return gradient;
};

const lineStyle = (color) => ({
    borderColor: color,
    borderWidth: 2.5,
    tension: 0.4,
    pointRadius: 0,
    pointHoverRadius: 5,
    pointHoverBackgroundColor: color,
    pointHoverBorderColor: "#fff",
    pointHoverBorderWidth: 2,
});

const buildOptions = (colors) => ({
    aspectRatio: 3,
    interaction: { mode: "index", intersect: false },
    plugins: {
        legend: { display: false },
        tooltip: {
            backgroundColor: colors.surfaceRaised,
            borderColor: colors.line,
            borderWidth: 1,
            titleColor: colors.ink,
            bodyColor: colors.inkMuted,
            padding: 12,
            cornerRadius: 10,
            usePointStyle: true,
            callbacks: {
                label: (item) => ` ${item.dataset.label}: ${formatBRL(item.parsed.y)}`,
            },
        },
    },
    scales: {
        x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: colors.inkSubtle, maxTicksLimit: 8, maxRotation: 0 },
        },
        y: {
            beginAtZero: true,
            grid: { color: withAlpha(colors.ink, 0.06) },
            border: { display: false },
            ticks: {
                color: colors.inkSubtle,
                maxTicksLimit: 5,
                callback: (value) =>
                    value.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                        notation: "compact",
                    }),
            },
        },
    },
});

// Gráfico de linhas de entradas e saídas com seletor de período
export default function IncomeExpenseChart({ transactions }) {
    const { theme } = useTheme();
    const colors = getColors();

    // Período selecionado no gráfico
    const [periodId, setPeriodId] = useState("3m");
    const period = PERIODS.find((p) => p.id === periodId);

    const buckets = useMemo(() => buildBuckets(period, transactions), [period, transactions]);

    const options = useMemo(() => {
        const chartOptions = buildOptions(getColors());
        return {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        ...chartOptions.plugins.tooltip.callbacks,
                        title: (items) => buckets[items[0].dataIndex]?.title ?? "",
                    },
                },
            },
        };
        // theme: refaz as cores ao trocar o tema
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [buckets, theme]);

    const lineData = {
        labels: buckets.map((m) => m.label),
        datasets: [
            {
                label: "Entradas",
                data: buckets.map((m) => m.income),
                ...lineStyle(colors.accent),
                fill: true,
                backgroundColor: areaGradient(colors.accent),
            },
            {
                label: "Saídas",
                data: buckets.map((m) => m.expense),
                ...lineStyle(colors.highlight),
                fill: false,
            },
        ],
    };

    return (
        <div className="panel-glass w-full p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-2">
                    <div>
                        <h2 className="text-lg font-semibold text-ink">Entradas e saídas</h2>
                        <p className="text-sm text-ink-subtle">{period.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-ink-muted">
                    <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.accent }} />
                        Entradas
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.highlight }} />
                        Saídas
                    </span>
                    </div>
                </div>

                {/* Seletor de período */}
                <div
                    role="tablist"
                    aria-label="Período do gráfico"
                    className="flex p-1 gap-1 rounded-xl bg-canvas/60 border border-line"
                >
                    {PERIODS.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            role="tab"
                            aria-selected={p.id === periodId}
                            onClick={() => setPeriodId(p.id)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-lg border border-transparent transition-colors ${
                                p.id === periodId
                                    ? "btn-glass"
                                    : "text-ink-muted hover:text-ink"
                            }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>
            <Line data={lineData} options={options} />
        </div>
    );
}
