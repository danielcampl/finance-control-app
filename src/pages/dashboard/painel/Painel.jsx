import { useMemo } from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";
import { formatBRL } from "lib/format";
import { useTransactions } from "features/expenses/useTransactions";
import { summarize } from "features/expenses/transactionsService";
import { useBanks } from "features/expenses/useBanks";
import IncomeExpenseDonut from "features/expenses/IncomeExpenseDonut";
import BankLogo from "features/institutions/BankLogo";
import InvestmentChart from "features/investments/InvestmentChart";
import { bankColor } from "features/institutions/institutions";
import { Historico } from "..";
import {
    CreditCard,
    DollarSign,
    ChartNoAxesColumnIncreasing,
    Wallet,
    HandCoins,
} from "lucide-react";

const CARD_GRID = "grid grid-cols-2 md:grid-cols-2 min-[1340px]:grid-cols-3 gap-3 md:gap-4";
const STAT_CARD = "card-glow overflow-hidden p-3 md:p-4 flex items-center gap-2 md:gap-3 text-ink";
const STAT_ICON = "w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-full flex items-center justify-center";
const STAT_LABEL = "text-xs md:text-sm font-medium text-ink-muted";
const STAT_VALUE = "text-base md:text-xl font-bold truncate";
const BANK_GRID = "grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 md:gap-4";

const sumBy = (list, predicate) =>
    list.filter(predicate).reduce((acc, t) => acc + (Number(t.amount) || 0), 0);

export default function Painel() {
    const { transactions } = useTransactions();
    const { banks, bankNames } = useBanks();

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
        <Card className="bg-transparent text-ink shadow-none rounded-none px-0 lg:px-10 xl:px-44 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-4">
            <Header />
            <CardBody className="w-full flex-1 p-0 flex flex-col gap-4">
                <div className={CARD_GRID}>
                    {/* Card fixo: Crédito Utilizado */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <CreditCard className="w-4 h-4 md:w-5 md:h-5 text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Crédito Utilizado</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(totalCredito)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Débito Utilizado */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <CreditCard className="w-4 h-4 md:w-5 md:h-5 text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Débito Utilizado</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(totalDebito)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Gastos */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Gastos</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(totalGastos)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Investimentos*/}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <ChartNoAxesColumnIncreasing className="w-4 h-4 md:w-5 md:h-5 text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Investimentos</p>
                            <p className={`${STAT_VALUE} text-success`}>{"R$0,00"}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Reservas */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <Wallet className="w-4 h-4 md:w-5 md:h-5 text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Reservas</p>
                            <p className={`${STAT_VALUE} text-success`}>{"R$0,00"}</p>
                        </div>
                    </div>
                    {/* Card fixo: Total de Dividendos */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <HandCoins className="w-4 h-4 md:w-5 md:h-5 text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Total de Dividendos</p>
                            <p className={`${STAT_VALUE} text-success`}>{"R$0,00"}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 2xl:flex-row 2xl:*:flex-1 2xl:*:min-w-0">
                    <InvestmentChart items={[]} />
                    <IncomeExpenseDonut transactions={transactions} />
                </div>

                <Typography className="!text-ink-muted text-lg md:text-xl font-bold">
                    Resumo de Gastos
                </Typography>

                {/* Cards individuais */}
                {Object.keys(summaryByBank).length === 0 ? (
                    <div className="card-glow p-4 text-center text-sm text-ink-muted">
                        Nenhum gasto registrado.
                    </div>
                ) : (
                    <div className={BANK_GRID}>
                        {Object.entries(summaryByBank).map(([bankId, values]) => {
                            const bank = banks.find((b) => b.id === bankId) ?? { id: bankId, name: bankNames[bankId] ?? bankId };
                            const color = bankColor(bankId);
                            return (
                                <div key={bankId} className="card-glow overflow-hidden p-3 md:p-4 flex items-center gap-3 text-ink">
                                    {color && (
                                        <div
                                            className="absolute inset-0 -z-10 pointer-events-none"
                                            style={{ backgroundColor: color, opacity: 0.12 }}
                                        />
                                    )}
                                    <BankLogo bank={bank} size="base" />
                                    <div className="min-w-0 flex-1">
                                        <p className={`${STAT_LABEL} truncate`}>{bank.name}</p>
                                        <p className={`text-base md:text-lg font-bold truncate ${values.total < 0 ? "text-danger" : "text-ink"}`}>
                                            {formatBRL(values.total)}
                                        </p>
                                        <p className="text-xs truncate">
                                            <span className="text-success">+{formatBRL(values.income)}</span>
                                            <span className="text-ink-subtle"> · </span>
                                            <span className="text-danger">-{formatBRL(values.expense)}</span>
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="flex flex-col gap-4">
                <Typography className="!text-ink-muted text-lg md:text-xl font-bold">
                    Histórico de Gastos
                </Typography>
                <Historico />
                </div>
            </CardBody>
            <Footer />
        </Card >
    );
}
