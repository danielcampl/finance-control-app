import { CardBody } from "@material-tailwind/react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { useBanks } from "features/banks/useBanks";
import { PIX_BANK, deleteBank } from "features/banks/banksService";

import { useTransactions } from "features/transactions/useTransactions";
import { payBill, summarize } from "features/transactions/transactionsService";
import FinanceSummary from "features/transactions/FinanceSummary";
import TransactionForm from "features/transactions/TransactionForm";
import TransactionTable from "features/transactions/TransactionTable";

// Fatura em aberto de um banco: resumo, novo lançamento e tabela
export default function Banco() {
  const navigate = useNavigate();
  const { bankId } = useParams();
  const { banks } = useBanks();
  const { transactions, user } = useTransactions({ bankId, onlyOpen: true });
  const { income, expense, total } = summarize(transactions);

  const bank = banks.find((b) => b.id === bankId);

  const handleDeleteBank = async () => {
    if (!user || !window.confirm(`Remover o banco ${bank.name}?`)) return;
    try {
      await deleteBank(user.uid, bankId);
      navigate("/dashboard/gastos");
    } catch (error) {
      console.error("Erro ao remover banco:", error);
    }
  };

  const handlePayBill = async () => {
    if (!user || !window.confirm("Deseja mesmo pagar o cartão?")) return;
    try {
      await payBill(user.uid, transactions);
    } catch (error) {
      console.error("Erro ao pagar cartão:", error);
    }
  };

  return (
    <div className="panel-glass p-4 md:p-6 flex flex-col gap-4">
      <div className="flex justify-between gap-3 w-full md:px-6">

        <button
          onClick={() => navigate("/dashboard/gastos")}
          className="w-20 text-sm flex items-center gap-2 p-2 btn-glass rounded"
        >
          <FiArrowLeft size={15} />
          Voltar
        </button>

        {/* Lista de bancos com botão remover */}
        <div className="flex gap-2">
          {bank && bank.id !== PIX_BANK.id && (
            <button
              type="button"
              onClick={handleDeleteBank}
              className="btn-glass px-3 py-2 text-sm btn-glow-danger"
            >
              Remover {bank.name}
            </button>
          )}
        </div>
      </div>

      <CardBody className="p-0 md:p-6">
        <section className="flex flex-col gap-6">
          <TransactionForm bankId={bankId}>
            <button
              type="button"
              onClick={handlePayBill}
              className="w-full sm:w-44 h-10 font-sans font-semibold btn-glow-danger"
            >
              Pagar Cartão
            </button>
          </TransactionForm>
          <FinanceSummary income={income} expense={expense} total={total} />
          <TransactionTable items={transactions} />
        </section>
      </CardBody>
    </div>
  );
}
