import { FiArrowLeft } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { useBanks } from "features/expenses/useBanks";
import { PIX_BANK, deleteBank } from "features/expenses/banksService";
import { Typography } from "@material-tailwind/react";

import { useTransactions } from "features/expenses/useTransactions";
import { payBill, summarize } from "features/expenses/transactionsService";
import FinanceSummary from "features/expenses/FinanceSummary";
import TransactionForm from "features/expenses/TransactionForm";
import TransactionTable from "features/expenses/TransactionTable";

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
    <div className="flex flex-col gap-4">
      <FinanceSummary income={income} expense={expense} total={total} />
      <div className="panel-glass relative z-10 p-4 md:p-5 flex flex-col gap-4">
        <div className="flex justify-between gap-3 w-full md:px-2">

          <button
            onClick={() => navigate("/dashboard/gastos")}
            className="w-20 text-sm flex items-center gap-2 p-2 btn-glass rounded"
          >
            <FiArrowLeft size={15} />
            Voltar
          </button>
        </div>
        <h1 className="text-xl sm:text-2xl md:text-3xl tracking-tight leading-tight">
          <span className="font-medium text-ink-muted text-lg md:text-xl">Adicionar Nova Transação</span>
        </h1>

        <TransactionForm bankId={bankId}>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handlePayBill}
              className="w-full sm:w-44 h-10 font-sans font-semibold btn-glow-success"
            >
              Pagar Cartão
            </button>
            {bank && bank.id !== PIX_BANK.id && (
              <button
                type="button"
                onClick={handleDeleteBank}
                className="w-full sm:w-44 h-10 font-sans font-semibold btn-glow-danger"
              >
                Remover {bank.name}
              </button>
            )}
          </div>
        </TransactionForm>
      </div>
      <div className="flex flex-col gap-4">
        {bank && (
          <Typography className="!text-ink-muted text-lg md:text-xl font-bold">
            Histórico do Cartão {bank.name}
          </Typography>
        )}
        <TransactionTable items={transactions} />
      </div>
    </div>
  );
}
