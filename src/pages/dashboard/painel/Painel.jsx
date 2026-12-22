import { useMemo } from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";
import { formatBRL } from "lib/format";
import { useTransactions } from "features/expenses/useTransactions";
import { summarize } from "features/expenses/transactionsService";
import { useBanks } from "features/expenses/useBanks";
import IncomeExpenseDonut from "features/expenses/IncomeExpenseDonut";
import { Historico } from "..";
import {
    CreditCard,
    DollarSign,
    ChartNoAxesColumnIncreasing,
    Wallet,
    HandCoins,
} from "lucide-react";

const CARD_GRID = "grid grid-cols-2 md:grid-cols-2 min-[1340px]:grid-cols-3 gap-3 md:gap-6";
const STAT_CARD = "card-glow overflow-hidden p-3 md:p-6 flex items-center gap-2 md:gap-4 text-ink";
const STAT_ICON = "w-9 h-9 md:w-12 md:h-12 shrink-0 rounded-full flex items-center justify-center";
const STAT_LABEL = "text-xs md:text-sm font-medium text-ink-muted";
const STAT_VALUE = "text-base md:text-2xl font-bold truncate";

const sumBy = (list, predicate) =>
    list.filter(predicate).reduce((acc, t) => acc + (Number(t.amount) || 0), 0);

export default function Painel() {
    const { transactions } = useTransactions();
    const { bankNames } = useBanks();

    const openTransactions = useMemo(() => transactions.filter((t) => !t.settled), [transactions]);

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
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <CreditCard className="w-4 h-4 md:w-[22px] md:h-[22px] text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Crédito Utilizado</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(totalCredito)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Débito Utilizado */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <CreditCard className="w-4 h-4 md:w-[22px] md:h-[22px] text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Débito Utilizado</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(totalDebito)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Gastos */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <DollarSign className="w-4 h-4 md:w-[22px] md:h-[22px] text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Gastos</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(totalGastos)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Investimentos*/}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <ChartNoAxesColumnIncreasing className="w-4 h-4 md:w-[22px] md:h-[22px] text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Investimentos</p>
                            <p className={`${STAT_VALUE} text-success`}>{"R$0,00"}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Reservas */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <Wallet className="w-4 h-4 md:w-[22px] md:h-[22px] text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Reservas</p>
                            <p className={`${STAT_VALUE} text-success`}>{"R$0,00"}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Dividendos */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <HandCoins className="w-4 h-4 md:w-[22px] md:h-[22px] text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Dividendos</p>
                            <p className={`${STAT_VALUE} text-success`}>{"R$0,00"}</p>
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
