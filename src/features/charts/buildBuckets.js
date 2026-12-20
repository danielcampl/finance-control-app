// Lógica dos períodos do gráfico de entradas e saídas
import { dayMonth, monthLong, monthShort } from "lib/format";

const DAY_MS = 24 * 60 * 60 * 1000;

// Períodos do gráfico, sempre alinhados ao calendário: começam no dia 1
// do mês mais antigo e vão até o fim do mês atual.
export const PERIODS = [
    { id: "1m", label: "1 mês", unit: "day", months: 1, subtitle: "Mês atual, por dia" },
    { id: "3m", label: "3 meses", unit: "week", months: 3, subtitle: "Últimos 3 meses, por semana" },
    { id: "6m", label: "6 meses", unit: "month", months: 6, subtitle: "Últimos 6 meses, por mês" },
    { id: "1y", label: "1 ano", unit: "month", months: 12, subtitle: "Últimos 12 meses, por mês" },
];

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
// Dias entre duas datas locais (Math.round compensa o horário de verão)
const daysBetween = (a, b) => Math.round((startOfDay(b) - startOfDay(a)) / DAY_MS);

// Cria os intervalos do período e soma entradas/saídas de cada um.
// Intervalos que ainda não começaram ficam em zero.
export function buildBuckets(period, transactions) {
    const today = startOfDay(new Date());
    const { unit, months } = period;
    const first = new Date(today.getFullYear(), today.getMonth() - (months - 1), 1);
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 1); // dia 1 do próximo mês
    const buckets = [];
    let indexOf;

    if (unit === "month") {
        for (let i = 0; i < months; i++) {
            const d = new Date(first.getFullYear(), first.getMonth() + i, 1);
            buckets.push({
                start: d,
                label: monthShort(d),
                title: monthLong(d),
            });
        }
        const firstIdx = first.getFullYear() * 12 + first.getMonth();
        indexOf = (d) => d.getFullYear() * 12 + d.getMonth() - firstIdx;
    } else {
        const step = unit === "week" ? 7 : 1;
        const count = Math.ceil(daysBetween(first, end) / step);
        for (let i = 0; i < count; i++) {
            const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i * step);
            buckets.push({
                start: d,
                label: dayMonth(d),
                title: step === 7 ? `Semana de ${dayMonth(d)}` : d.toLocaleDateString("pt-BR"),
            });
        }
        indexOf = (d) => Math.floor(daysBetween(first, d) / step);
    }

    buckets.forEach((b) => {
        b.future = b.start > today;
        b.income = 0;
        b.expense = 0;
    });

    transactions.forEach((t) => {
        const d = new Date(t.date);
        if (Number.isNaN(d.getTime()) || d < first || d >= end) return;
        const bucket = buckets[indexOf(d)];
        if (!bucket || bucket.future) return; // fora do período ou no futuro
        if (t.type === "entrada") bucket.income += Number(t.amount) || 0;
        else if (t.type === "saida") bucket.expense += Number(t.amount) || 0;
    });

    return buckets;
}
