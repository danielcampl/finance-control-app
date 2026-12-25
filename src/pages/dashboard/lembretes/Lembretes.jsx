import { useMemo, useState } from "react";
import { useAuth } from "features/auth/useAuth";
import {
    Card,
    CardBody,
} from "@material-tailwind/react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import { formatBRL } from "lib/format";
import "react-datepicker/dist/react-datepicker.css";

import { addReminder } from "features/reminders/remindersService";
import { useReminders } from "features/reminders/useReminders";
import { selectTheme } from "styles/theme";
import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";
import {
    BanknoteArrowUp,
    BanknoteArrowDown,
    RotateCcwClock,
    CalendarDays,
} from "lucide-react";
import ReminderTable from "features/reminders/ReminderTable";
import { summarizeReminders } from "features/reminders/reminderDates";

const CARD_GRID = "grid grid-cols-2 md:grid-cols-2 min-[1340px]:grid-cols-4 gap-3 md:gap-6";
const STAT_CARD = "card-glow overflow-hidden p-3 md:p-6 flex items-center gap-2 md:gap-4 text-ink";
const STAT_ICON = "w-9 h-9 md:w-12 md:h-12 shrink-0 rounded-full flex items-center justify-center";
const STAT_LABEL = "text-xs md:text-sm font-medium text-ink-muted";
const STAT_VALUE = "text-base md:text-2xl font-bold truncate";
const inputClass = "field w-full h-[38px] px-2";

const optionsType = [
    { value: "saida", label: "Conta a pagar" },
    { value: "entrada", label: "Conta a receber" },
];

const optionsPayment = [
    { value: "Conta principal", label: "Conta principal" },
];

const optionsCategory = [
    { value: "Compras", label: "Compras" },
    { value: "Transporte", label: "Transporte" },
    { value: "Casa", label: "Casa" },
    { value: "Faculdade", label: "Faculdade" },
    { value: "Salário", label: "Salário" },
    { value: "Outros", label: "Outros" },
];

export default function Lembretes() {
    const { user } = useAuth();
    const { reminders, loading } = useReminders();
    const [desc, setDesc] = useState("");
    const [amount, setAmount] = useState("");
    const [payment, setPayment] = useState(null);
    const [category, setCategory] = useState(null);
    const [obs, setObs] = useState("");
    const [type, setType] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);

    const resetForm = () => {
        setDesc("");
        setAmount("");
        setPayment(null);
        setCategory(null);
        setObs("");
        setType(null);
        setSelectedDate(null);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!user) return alert("Usuário não logado!");
        if (!type) return alert("Selecione um tipo!");
        if (!desc || !amount) return alert("Informe uma descrição e um valor");

        const totalAmount = parseFloat(amount);
        if (!(totalAmount > 0)) return alert("O valor deve ser positivo");

        try {
            await addReminder(user.uid, {
                uid: user.uid,
                desc,
                amount: totalAmount,
                obs: obs.trim() || null,
                payment: payment?.value ?? null,
                category: category?.value ?? null,
                type: type.value,
                date: (selectedDate ?? new Date()).toISOString(),
            });
            resetForm();
        } catch (err) {
            console.error("Erro ao salvar lembrete:", err);
        }
    };

    const summary = useMemo(() => summarizeReminders(reminders), [reminders]);

    return (
        <Card className="bg-transparent text-ink shadow-none rounded-none px-0 lg:px-10 xl:px-44 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-4 md:gap-6">
            <Header />
            <CardBody className="w-full flex-1 p-0 flex flex-col gap-4 md:gap-6">
                <div className={CARD_GRID}>
                    {/* Card fixo: A pagar */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <BanknoteArrowDown className="w-4 h-4 md:w-[22px] md:h-[22px] text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>A pagar</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(summary.payable)}</p>
                        </div>
                    </div>
                    {/* Card fixo: A receber */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-success/20`}>
                            <BanknoteArrowUp className="w-4 h-4 md:w-[22px] md:h-[22px] text-success" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>A receber</p>
                            <p className={`${STAT_VALUE} text-success`}>{formatBRL(summary.receivable)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Vencidos */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-danger/20`}>
                            <RotateCcwClock className="w-4 h-4 md:w-[22px] md:h-[22px] text-danger" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Vencidos</p>
                            <p className={`${STAT_VALUE} text-danger`}>{formatBRL(summary.overdue)}</p>
                        </div>
                    </div>
                    {/* Card fixo: Hoje / Próximos 7 dias */}
                    <div className={STAT_CARD}>
                        <div className={`${STAT_ICON} bg-ink/20`}>
                            <CalendarDays className="w-4 h-4 md:w-[22px] md:h-[22px] text-ink" />
                        </div>
                        <div className="min-w-0">
                            <p className={STAT_LABEL}>Hoje / Próximos 7 dias</p>
                            <p className={`${STAT_VALUE} text-ink`}>{formatBRL(summary.nextDays)}</p>
                        </div>
                    </div>
                </div>

                {/* BLOCO DE CRIAÇÃO DE LEMBRETES */}
                <div className="panel-glass relative z-10 w-full flex flex-col gap-4 px-4 py-3 md:px-6 md:py-4">
                    <div className="w-full flex flex-col gap-6">
                        <h1 className="text-xl sm:text-2xl md:text-3xl tracking-tight leading-tight">
                            <span className="font-medium text-ink-muted text-[24px]">Criar Novo Lembrete</span>
                        </h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 w-full">
                            <div className="flex flex-col">
                                <span className="text-sm text-ink-muted">Tipo</span>
                                <Select
                                    theme={selectTheme}
                                    options={optionsType}
                                    value={type}
                                    onChange={setType}
                                    placeholder="Tipo"
                                    isClearable
                                />
                            </div>
                            <div className="flex flex-col sm:col-span-2 xl:col-span-1">
                                <span className="text-sm text-ink-muted">Conta / Cartão</span>
                                <Select
                                    theme={selectTheme}
                                    options={optionsPayment}
                                    value={payment}
                                    onChange={setPayment}
                                    isClearable
                                    placeholder="Selecione"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-ink-muted">Valor</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className={inputClass}
                                    placeholder="Valor"
                                    required
                                />
                            </div>
                            <div className="flex flex-col w-full">
                                <span className="text-sm text-ink-muted">Vencimento</span>
                                <DatePicker
                                    selected={selectedDate}
                                    onChange={setSelectedDate}
                                    placeholderText={new Date().toLocaleDateString("pt-BR", { year: "numeric", month: "short", day: "numeric" })}
                                    wrapperClassName="w-full"
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-ink-muted">Categoria</span>
                                <Select
                                    theme={selectTheme}
                                    options={optionsCategory}
                                    value={category}
                                    onChange={setCategory}
                                    placeholder="Selecione"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap w-full gap-4 sm:items-end">
                            <div className="flex flex-col flex-1 sm:basis-60">
                                <span className="text-sm text-ink-muted">Descrição</span>
                                <input
                                    value={desc}
                                    onChange={(e) => setDesc(e.target.value)}
                                    className={inputClass}
                                    placeholder="Escreva uma descrição"
                                    required
                                />
                            </div>
                            <div className="flex flex-col flex-1 sm:basis-60">
                                <span className="text-sm text-ink-muted">Observação</span>
                                <input
                                    value={obs}
                                    onChange={(e) => setObs(e.target.value)}
                                    className={inputClass}
                                    placeholder="Opcional"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={handleSave}
                                className="w-full sm:w-44 h-10 font-sans font-semibold btn-glow"
                            >
                                + Adicionar lembrete
                            </button>
                        </div>
                    </div>
                </div>

                {/* TABELA DE CONTAS */}
                <div className="flex flex-1">
                    {loading ? (
                        <p className="text-ink-muted">Carregando despesas...</p>
                    ) : (
                        <ReminderTable items={reminders} />
                    )}
                </div>

            </CardBody>
            <Footer />
        </Card>
    )
};