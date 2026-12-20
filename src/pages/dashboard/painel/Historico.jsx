import { useEffect, useMemo, useState } from "react";
import { Card, CardBody } from "@material-tailwind/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IoArrowDownCircleOutline, IoArrowUpCircleOutline } from "react-icons/io5";

import { useTransactions } from "features/transactions/useTransactions";
import { useBanks } from "features/banks/useBanks";
import { formatBRL, monthLong as monthTitle, monthShortYear as shortMonth } from "lib/format";

const monthKey = (d) => d.getFullYear() * 12 + d.getMonth();
const firstOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
const PAGE_SIZES = [10, 30, 50];

const installmentsLabel = (t) => {
    if (!t.installments || t.installments === "À Vista") return "À vista";
    const total = parseInt(t.installments, 10);
    return `${t.paid ?? 1}/${total}`;
};

const formatDay = (date) => date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

// Valor com a seta de entrada ou saída
const Amount = ({ transaction: t }) => (
    <span className="flex items-center gap-1.5 whitespace-nowrap">
        {t.type === "saida" ? (
            <IoArrowDownCircleOutline className="text-danger shrink-0" />
        ) : (
            <IoArrowUpCircleOutline className="text-success shrink-0" />
        )}
        {formatBRL(t.amount)}
    </span>
);

const StatusBadge = ({ settled }) => (
    <span
        className={`px-2 py-0.5 text-xs rounded-full border whitespace-nowrap ${settled
            ? "bg-success/10 text-success border-success/30"
            : "bg-warning/10 text-warning border-warning/30"
            }`}
    >
        {settled ? "Quitado" : "Em aberto"}
    </span>
);

export default function Historico() {
    const { transactions, loading } = useTransactions();
    const { bankNames } = useBanks();

    const [month, setMonth] = useState(() => firstOfMonth(new Date()));

    const [limit, setLimit] = useState(PAGE_SIZES[0]);
    const [page, setPage] = useState(1);

    // Lançamentos com data válida
    const dated = useMemo(
        () =>
            transactions
                .map((t) => ({ ...t, _date: new Date(t.date) }))
                .filter((t) => !Number.isNaN(t._date.getTime())),
        [transactions]
    );

    // Meses que têm algum lançamento (mais recente primeiro)
    const monthsWithData = useMemo(() => {
        const keys = new Map();
        dated.forEach((t) => keys.set(monthKey(t._date), firstOfMonth(t._date)));
        return [...keys.values()].sort((a, b) => b - a);
    }, [dated]);

    // Lançamentos do mês selecionado (mais recente primeiro)
    const items = useMemo(
        () =>
            dated
                .filter((t) => monthKey(t._date) === monthKey(month))
                .sort((a, b) => b._date - a._date),
        [dated, month]
    );

    // Trocar o mês ou a quantidade por página volta para a primeira página
    useEffect(() => {
        setPage(1);
    }, [month, limit]);

    // Math.min evita uma página vazia quando a lista diminui
    const totalPages = Math.max(1, Math.ceil(items.length / limit));
    const currentPage = Math.min(page, totalPages);
    const start = (currentPage - 1) * limit;
    const visibleItems = items.slice(start, start + limit);

    const shiftMonth = (n) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));
    const monthInputValue = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;

    const handleMonthInput = (e) => {
        if (!e.target.value) return;
        const [y, m] = e.target.value.split("-").map(Number);
        setMonth(new Date(y, m - 1, 1));
    };

    return (
        <Card className="bg-transparent text-ink shadow-none rounded-none p-0 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-6">
            <CardBody className="w-full flex-1 p-0 flex flex-col gap-6">
                {/* Seleção do mês */}
                <div className="panel-glass p-4 md:p-6 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={() => shiftMonth(-1)}
                                className="btn-glass p-2"
                                aria-label="Mês anterior"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <h2 className="flex-1 text-lg sm:text-xl font-semibold text-ink sm:min-w-[190px] text-center">
                                {monthTitle(month)}
                            </h2>
                            <button
                                type="button"
                                onClick={() => shiftMonth(1)}
                                className="btn-glass p-2"
                                aria-label="Próximo mês"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>

                        <label className="flex items-center gap-2 text-sm text-ink-muted w-full sm:w-auto whitespace-nowrap">
                            Ir para
                            <input
                                type="month"
                                value={monthInputValue}
                                onChange={handleMonthInput}
                                className="field h-10 sm:h-9 px-3 flex-1 min-w-0"
                            />
                        </label>
                        {monthsWithData.length > 0 && (
                            <div className="flex flex-col gap-2">
                                <span className="text-xs uppercase tracking-wide text-ink-subtle">
                                    Meses com lançamentos
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {monthsWithData.map((m) => (
                                        <button
                                            key={monthKey(m)}
                                            type="button"
                                            onClick={() => setMonth(m)}
                                            className={`px-3 py-1 text-sm rounded-lg border transition-colors ${monthKey(m) === monthKey(month)
                                                ? "btn-glass"
                                                : "border-line text-ink-muted hover:text-ink hover:border-ink-subtle"
                                                }`}
                                        >
                                            {shortMonth(m)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    {items.length > PAGE_SIZES[0] && (
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 text-sm text-ink-muted">
                            <span>Mostrando {start + 1}–{start + visibleItems.length} de {items.length} transações</span>
                            <label className="flex items-center gap-2">
                                Mostrar
                                <select
                                    value={limit}
                                    onChange={(e) => setLimit(Number(e.target.value))}
                                    className="btn-glass h-9 px-3 cursor-pointer focus:outline-none"
                                >
                                    {PAGE_SIZES.map((n) => (
                                        <option key={n} value={n}>{n}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                    )}

                    {/* Lançamentos do mês */}
                    <div className="panel-glass px-4 py-1 lg:p-6 text-ink">
                        {loading ? (
                            <p className="py-3 lg:py-0 text-ink-muted">Carregando...</p>
                        ) : items.length === 0 ? (
                            <p className="py-3 lg:py-0 text-ink-muted">
                                Nenhum lançamento em {monthTitle(month).toLowerCase()}.
                            </p>
                        ) : (
                            <>
                            {/* Telas pequenas: lista */}
                            <ul className="lg:hidden">
                                {visibleItems.map((t) => (
                                    <li key={t.id} className="py-3 flex items-start justify-between gap-3 border-b border-line last:border-b-0">
                                        <div className="min-w-0">
                                            <p className="font-medium break-words">{t.desc}</p>
                                            <p className="text-xs text-ink-muted">
                                                {formatDay(t._date)} · {bankNames[t.bankId] ?? t.bankId ?? "—"} · {t.payment || "—"} · {installmentsLabel(t)}
                                            </p>
                                        </div>
                                        <div className="shrink-0 flex flex-col items-end gap-1">
                                            <Amount transaction={t} />
                                            <StatusBadge settled={t.settled} />
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            {/* Telas grandes: tabela */}
                            <div className="hidden lg:block overflow-x-auto">
                                <table className="w-full border-collapse text-left text-sm md:text-base">
                                    <thead className="text-ink-muted">
                                        <tr>
                                            <th className="pb-3 border-b border-line font-medium">Data</th>
                                            <th className="pb-3 border-b border-line font-medium">Banco</th>
                                            <th className="pb-3 border-b border-line font-medium">Descrição</th>
                                            <th className="pb-3 border-b border-line font-medium">Pagamento</th>
                                            <th className="pb-3 border-b border-line font-medium">Parcelas</th>
                                            <th className="pb-3 border-b border-line font-medium">Valor</th>
                                            <th className="pb-3 border-b border-line font-medium">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {visibleItems.map((t) => (
                                            <tr key={t.id} className="border-b border-line last:border-b-0">
                                                <td className="py-3 pr-3 whitespace-nowrap">
                                                    {formatDay(t._date)}
                                                </td>
                                                <td className="py-3 pr-3 whitespace-nowrap">
                                                    {bankNames[t.bankId] ?? t.bankId ?? "—"}
                                                </td>
                                                <td className="py-3 pr-3 break-words">{t.desc}</td>
                                                <td className="py-3 pr-3">{t.payment || "—"}</td>
                                                <td className="py-3 pr-3">{installmentsLabel(t)}</td>
                                                <td className="py-3 pr-3 whitespace-nowrap">
                                                    <Amount transaction={t} />
                                                </td>
                                                <td className="py-3">
                                                    <StatusBadge settled={t.settled} />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            </>
                        )}
                    </div>

                    {/* Navegação entre páginas */}
                    {!loading && totalPages > 1 && (
                        <div className="flex items-center justify-center gap-4 pt-4 border-t border-line text-sm text-ink-muted">
                            <button
                                type="button"
                                onClick={() => setPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="btn-glass p-2 disabled:opacity-40 disabled:pointer-events-none"
                                aria-label="Página anterior"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <span>Página {currentPage} de {totalPages}</span>
                            <button
                                type="button"
                                onClick={() => setPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="btn-glass p-2 disabled:opacity-40 disabled:pointer-events-none"
                                aria-label="Próxima página"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </CardBody>
        </Card>
    );
}
