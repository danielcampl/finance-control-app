import { useMemo, useState } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    Tooltip,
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

ChartJS.register(Tooltip, CategoryScale, LinearScale, LineElement, PointElement, Filler);

const areaGradient = (color) => (context) => {
    const { ctx, chartArea } = context.chart;
    if (!chartArea) return "transparent";
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, withAlpha(color, 0.35));
    gradient.addColorStop(1, withAlpha(color, 0));
    return gradient;
};

const periodEnd = () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth() + 1, 1);
};

function buildSeries(period, items) {
    const buckets = buildBuckets(period, []);
    const end = periodEnd();
    const entries = items
        .map((item) => ({ date: new Date(item.date), amount: Number(item.amount) || 0 }))
        .filter((item) => !Number.isNaN(item.date.getTime()));

    return buckets.map((bucket, i) => {
        if (bucket.future) return { ...bucket, value: null };
        const limit = buckets[i + 1]?.start ?? end;
        const value = entries.reduce((acc, item) => (item.date < limit ? acc + item.amount : acc), 0);
        return { ...bucket, value };
    });
}

export default function InvestmentChart({ items = [] }) {
    useTheme();
    const colors = getColors();

    const [periodId, setPeriodId] = useState("6m");
    const period = PERIODS.find((p) => p.id === periodId);

    const series = useMemo(() => buildSeries(period, items), [period, items]);

    const hasData = items.length > 0;
    const current = [...series].reverse().find((b) => b.value !== null)?.value ?? 0;

    const data = {
        labels: series.map((b) => b.label),
        datasets: [
            {
                label: "Patrimônio",
                data: series.map((b) => b.value),
                borderColor: colors.accent,
                borderWidth: 2.5,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: hasData ? 5 : 0,
                pointHoverBackgroundColor: colors.accent,
                pointHoverBorderColor: "#fff",
                pointHoverBorderWidth: 2,
                fill: true,
                backgroundColor: areaGradient(colors.accent),
            },
        ],
    };

    const options = {
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                enabled: hasData,
                backgroundColor: colors.surfaceRaised,
                borderColor: colors.line,
                borderWidth: 1,
                titleColor: colors.ink,
                bodyColor: colors.inkMuted,
                padding: 12,
                cornerRadius: 10,
                callbacks: {
                    title: (tooltipItems) => series[tooltipItems[0].dataIndex]?.title ?? "",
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
                suggestedMax: hasData ? undefined : 1000,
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
    };

    return (
        <div className="panel-glass w-full p-4 md:p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold text-ink">Evolução dos investimentos</h2>
                    <p className="text-sm text-ink-subtle">{period.subtitle}</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="sm:text-right">
                        <p className="text-xs text-ink-subtle">Patrimônio atual</p>
                        <p className="text-base md:text-lg font-bold text-ink">{formatBRL(current)}</p>
                    </div>
                    <select
                        value={periodId}
                        onChange={(e) => setPeriodId(e.target.value)}
                        aria-label="Período do gráfico de investimentos"
                        className="btn-glass h-9 pl-3 pr-8 text-sm font-medium cursor-pointer focus:outline-none"
                    >
                        {PERIODS.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="relative w-full h-56 md:h-64">
                <Line data={data} options={options} />
                {!hasData && (
                    <div className="absolute inset-0 pl-14 pb-8 flex items-center justify-center pointer-events-none">
                        <p className="px-3 py-1.5 rounded-lg bg-surface-raised text-center text-xs md:text-sm text-ink-subtle">
                            Nenhum investimento cadastrado ainda.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
