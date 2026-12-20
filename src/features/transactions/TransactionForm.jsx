import { useState } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { selectTheme } from "styles/theme";
import { useAuth } from "features/auth/useAuth";
import { addTransaction } from "features/transactions/transactionsService";

const optionsPayment = [
  { value: "Crédito", label: "Crédito" },
  { value: "Débito", label: "Débito" },
  { value: "Pix", label: "Pix" },
  { value: "Dinheiro", label: "Dinheiro" },
];

const optionsInstallment = Array.from({ length: 12 }, (_, i) => ({
  value: i === 0 ? "À Vista" : `${i + 1}x`,
  label: i === 0 ? "À Vista" : `${i + 1}x`,
}));

const paidInstallments = Array.from({ length: 12 }, (_, i) => ({
  value: `${i + 1}`,
  label: `${i + 1}`,
}));

const optionsType = [
  { value: "entrada", label: "Entrada" },
  { value: "saida", label: "Saída" },
];

// Mesma altura dos selects (38px)
const inputClass = "field w-full h-[38px] px-2";

// Formulário de novo lançamento de um banco.
// `children` aparece ao lado do botão Adicionar (ex.: "Pagar Cartão").
export default function TransactionForm({ bankId, children }) {
  const { user } = useAuth();
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState(null);
  const [installments, setInstallments] = useState(null);
  const [paid, setPaid] = useState(null);
  const [type, setType] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const resetForm = () => {
    setDesc("");
    setAmount("");
    setPayment(null);
    setInstallments(null);
    setPaid(null);
    setType(null);
    setSelectedDate(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!type) return alert("Selecione um tipo!");
    if (!payment) return alert("Selecione uma forma de pagamento!");
    if (!desc || !amount) return alert("Informe uma descrição e um valor");
    if (amount < 1) return alert("O valor deve ser positivo");
    if (!user) return alert("Usuário não logado!");

    const totalAmount = parseFloat(amount);
    const installmentsCount =
      installments && installments.value !== "À Vista"
        ? parseInt(installments.value.replace("x", ""), 10)
        : 1;

    try {
      await addTransaction(user.uid, {
        uid: user.uid,
        bankId,
        desc,
        amount: totalAmount / installmentsCount, // valor de cada parcela
        expense: false,
        payment: payment.value,
        installments: installments?.value || "À Vista",
        paid: paid?.value || 1,
        type: type.value,
        date: (selectedDate ?? new Date()).toISOString(),
      });
      resetForm();
    } catch (err) {
      console.error("Erro ao salvar transação:", err);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Linha 1: 5 colunas iguais (2 em telas médias, 1 no celular) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 w-full">
        <div className="flex flex-col sm:col-span-2 xl:col-span-1">
          <span className="text-sm text-ink-muted">Forma de Pagamento</span>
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
        <div className="flex flex-col">
          <span className="text-sm text-ink-muted">Parcelas</span>
          <Select
            theme={selectTheme}
            options={optionsInstallment}
            value={installments}
            onChange={setInstallments}
            placeholder="À vista"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-ink-muted">Parcelas Pagas</span>
          <Select
            theme={selectTheme}
            options={paidInstallments}
            value={paid}
            onChange={setPaid}
            placeholder="Padrão 1"
          />
        </div>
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
      </div>

      {/* Linha 2: a descrição (flex-1) ocupa o espaço que sobra; os botões
          descem para outra linha quando não cabem */}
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
        <div className="flex flex-col w-full sm:w-40">
          <span className="text-sm text-ink-muted">Data</span>
          <DatePicker
            selected={selectedDate}
            onChange={setSelectedDate}
            placeholderText={new Date().toLocaleDateString("pt-BR", { year: "numeric", month: "short", day: "numeric" })}
            wrapperClassName="w-full"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-44 h-10 font-sans font-semibold btn-glow"
          >
            Adicionar
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
