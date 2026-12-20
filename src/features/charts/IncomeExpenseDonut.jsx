import { useMemo, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";

import { getColors } from "styles/theme";
import { useTheme } from "features/theme/useTheme";
import { formatBRL } from "lib/format";
import { PERIODS, buildBuckets } from "features/charts/buildBuckets";

ChartJS.register(ArcElement, Tooltip);

const SLICES = [
    { key: "income", label: "Entradas", color: "success" },
    { key: "expense", label: "Saídas", color: "danger" },
];

const formatPercent = (value) =>
    value.toLocaleString("pt-BR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Gráfico de rosca com a divisão entre entradas e saídas no período escolhido
export default function IncomeExpenseDonut({ transactions }) {
    useTheme(); // renderiza de novo ao trocar o tema
    const colors = getColors();

    const [periodId, setPeriodId] = useState("1m");
    const period = PERIODS.find((p) => p.id === periodId);

    // Soma de entradas e saídas dentro do período
    const totals = useMemo(() => {
        const buckets = buildBuckets(period, transactions);
        return {
            income: buckets.reduce((acc, b) => acc + b.income, 0),
            expense: buckets.reduce((acc, b) => acc + b.expense, 0),
        };
    }, [period, transactions]);

    const movement = totals.income + totals.expense;
    const balance = totals.income - totals.expense;
    const hasData = movement > 0;

    const data = {
        labels: SLICES.map((s) => s.label),
        datasets: [
            {
                // Sem lançamentos, mostra um anel cinza vazio
                data: hasData ? SLICES.map((s) => totals[s.key]) : [1],
                backgroundColor: hasData ? SLICES.map((s) => colors[s.color]) : [colors.line],
                borderWidth: 0,
                spacing: hasData ? 3 : 0,
                borderRadius: 4,
                hoverOffset: hasData ? 6 : 0,
            },
        ],
    };

    const options = {
        cutout: "74%",
        maintainAspectRatio: false,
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
                    label: (item) =>
                        ` ${formatBRL(item.parsed)} (${formatPercent(item.parsed / movement)})`,
                },
            },
        },
    };

    return (
        <div className="panel-glass w-full p-4 md:p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold text-ink">Entradas e saídas</h2>
                    <p className="text-sm text-ink-subtle">{period.subtitle.split(",")[0]}</p>
                </div>

                {/* Seletor de período */}
                <select
                    value={periodId}
                    onChange={(e) => setPeriodId(e.target.value)}
                    aria-label="Período do gráfico"
                    className="btn-glass h-9 pl-3 pr-8 text-sm font-medium cursor-pointer focus:outline-none"
                >
                    {PERIODS.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-8">
                {/* Rosca com o saldo no centro */}
                <div className="relative w-56 h-56 shrink-0">
                    <Doughnut data={data} options={options} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className={`text-2xl font-bold ${balance < 0 ? "text-danger" : "text-ink"}`}>
                            {formatBRL(balance)}
                        </span>
                        <span className="text-sm text-ink-subtle">Saldo do período</span>
                    </div>
                </div>

                {/* Legenda: cor, nome, porcentagem e valor */}
                <ul className="w-full flex-1 flex flex-col">
                    {SLICES.map((s) => (
                        <li
                            key={s.key}
                            className="flex items-center gap-2 sm:gap-3 py-3 text-sm sm:text-base border-b border-line last:border-b-0"
                        >
                            <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: colors[s.color] }} />
                            <span className="flex-1 text-ink">{s.label}</span>
                            <span className="w-12 sm:w-16 text-right text-ink-muted">
                                {hasData ? formatPercent(totals[s.key] / movement) : "—"}
                            </span>
                            <span className="w-24 sm:w-32 text-right font-medium text-ink">{formatBRL(totals[s.key])}</span>
                        </li>
                    ))}
                    {!hasData && (
                        <li className="pt-3 text-sm text-ink-subtle">Nenhum lançamento neste período.</li>
                    )}
                </ul>
            </div>
        </div>
    );
}
