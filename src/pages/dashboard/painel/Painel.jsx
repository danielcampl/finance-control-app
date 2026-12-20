import { useMemo } from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";
import { formatBRL } from "lib/format";
import { useTransactions } from "features/transactions/useTransactions";
import { summarize } from "features/transactions/transactionsService";
import { useBanks } from "features/banks/useBanks";
import IncomeExpenseDonut from "features/charts/IncomeExpenseDonut";
import { Historico } from "..";
import {
    CreditCard,
    DollarSign,
    ChartNoAxesColumnIncreasing,
    Wallet,
    HandCoins,
} from "lucide-react";

// 1 coluna no celular, 2 no tablet e 3 quando os valores cabem
const CARD_GRID = "grid grid-cols-1 md:grid-cols-2 min-[1340px]:grid-cols-3 gap-3 md:gap-6";

const sumBy = (list, predicate) =>
    list.filter(predicate).reduce((acc, t) => acc + (Number(t.amount) || 0), 0);

export default function Painel() {
    const { transactions } = useTransactions();
    const { bankNames } = useBanks();

    // Lançamentos ainda não quitados (o gráfico usa todos, para mostrar o histórico)
    const openTransactions = useMemo(() => transactions.filter((t) => !t.settled), [transactions]);

    // Entradas/saídas em aberto por banco
    const summaryByBank = useMemo(() => {
        const byBank = {};
        openTransactions.forEach((t) => {
            const bankId = t.bankId || "desconhecido";
            (byBank[bankId] ??= []).push(t);
        });
        return Object.fromEntries(Object.entries(byBank).map(([id, list]) => [id, summarize(list)]));
    }, [openTransactions]);

    const totalCredito = sumBy(openTransactions, (t) => t.payment === "Crédito");
    const totalDebito = sumBy(openTransactions, (t) => t.payment === "Débito");
    const totalPix = sumBy(openTransactions, (t) => t.payment === "Pix" && t.type === "saida");
    const totalGastos = totalCredito + totalDebito + totalPix;

    return (
        <Card className="bg-transparent text-ink shadow-none rounded-none px-0 lg:px-10 xl:px-44 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-4 md:gap-6">
            <Header />
            <CardBody className="w-full flex-1 p-0 flex flex-col gap-4 md:gap-6">
                <div className={CARD_GRID}>
                    {/* Card fixo: Crédito Utilizado */}
                    <div className="card-glow overflow-hidden p-4 md:p-6 flex items-center gap-4 text-ink">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-danger/20 flex items-center justify-center">
                            <CreditCard size={22} className="text-danger" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-ink-muted">Crédito Utilizado</p>
                            <p className="text-2xl font-bold text-danger">{formatBRL(totalCredito)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Débito Utilizado */}
                    <div className="card-glow overflow-hidden p-4 md:p-6 flex items-center gap-4 text-ink">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-danger/20 flex items-center justify-center">
                            <CreditCard size={22} className="text-danger" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-ink-muted">Débito Utilizado</p>
                            <p className="text-2xl font-bold text-danger">{formatBRL(totalDebito)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Gastos */}
                    <div className="card-glow overflow-hidden p-4 md:p-6 flex items-center gap-4 text-ink">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-danger/20 flex items-center justify-center">
                            <DollarSign size={22} className="text-danger" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-ink-muted">Total de Gastos</p>
                            <p className="text-2xl font-bold text-danger">{formatBRL(totalGastos)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Investimentos*/}
                    <div className="card-glow overflow-hidden p-4 md:p-6 flex items-center gap-4 text-ink">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-success/20 flex items-center justify-center">
                            <ChartNoAxesColumnIncreasing size={22} className="text-success" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-ink-muted">Total de Investimentos</p>
                            <p className="text-2xl font-bold text-success">{"R$0,00"}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Reservas */}
                    <div className="card-glow overflow-hidden p-4 md:p-6 flex items-center gap-4 text-ink">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-success/20 flex items-center justify-center">
                            <Wallet size={22} className="text-success" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-ink-muted">Total de Reservas</p>
                            <p className="text-2xl font-bold text-success">{"R$0,00"}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Dividendos */}
                    <div className="card-glow overflow-hidden p-4 md:p-6 flex items-center gap-4 text-ink">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-success/20 flex items-center justify-center">
                            <HandCoins size={22} className="text-success" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-ink-muted">Total de Dividendos</p>
                            <p className="text-2xl font-bold text-success">{"R$0,00"}</p>
                        </div>
                    </div>
                </div>

                <IncomeExpenseDonut transactions={transactions} />

                <Typography className="!text-ink-muted text-xl md:text-2xl font-bold">
                    Resumo de Gastos
                </Typography>

                {/* Cards individuais */}
                <div className={CARD_GRID}>
                    {Object.entries(summaryByBank).map(([bankId, values]) => (
                        <Card key={bankId} className="p-4 md:p-6 card-glow text-ink">
                            <Typography variant="h6" className="mb-2">
                                {(bankNames[bankId] ?? bankId).toUpperCase()}
                            </Typography>
                            <Typography className="text-success">
                                Entradas: {formatBRL(values.income)}
                            </Typography>
                            <Typography className="text-danger">
                                Saídas: {formatBRL(values.expense)}
                            </Typography>
                            <Typography className="font-bold">
                                Total: {formatBRL(values.total)}
                            </Typography>
                        </Card>
                    ))}
                </div>
                <Historico />
            </CardBody>
            <Footer />
        </Card>
    );
}
