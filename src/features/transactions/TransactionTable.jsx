import { useAuth } from "features/auth/useAuth";
import { deleteTransaction } from "features/transactions/transactionsService";
import TransactionRow from "features/transactions/TransactionRow";

// Tabela da fatura em aberto de um banco (mais antigo → mais recente)
export default function TransactionTable({ items }) {
  const { user } = useAuth();

  const sorted = [...items].sort((a, b) => new Date(a.date) - new Date(b.date));

  const onDelete = async (id) => {
    if (!user) return;
    try {
      await deleteTransaction(user.uid, id);
    } catch (error) {
      console.error("Erro ao deletar transação:", error);
    }
  };

  const onEdit = () => {
    alert("Função ainda não implementada");
  };

  return (
    <div className="w-full max-h-[390px] mx-auto p-4 panel-glass text-ink rounded-lg">
      <div className="max-h-[290px] overflow-y-auto overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 bg-surface text-ink-muted">
            <tr>
              <th className="w-[10%] pb-2 border-b border-line hidden md:block">Pagamento</th>
              <th className="w-[30%] pb-2 border-b border-line text-xs md:text-base">Descrição</th>
              <th className="w-[10%] pb-2 border-b border-line text-xs md:text-base">Valor</th>
              <th className="w-[10%] pb-2 border-b border-line text-xs md:text-base">Parcelas</th>
              <th className="w-[10%] pb-2 border-b border-line hidden md:block">Pagas</th>
              <th className="w-[10%] pb-2 border-b border-line text-xs md:text-base">Data</th>
              <th className="w-[10%] pb-2 border-b border-line text-xs md:text-base">Tipo</th>
              <th className="w-[5%] pb-2 border-b border-line text-xs md:text-base"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item) => (
              <TransactionRow key={item.id} item={item} onDelete={onDelete} onEdit={onEdit} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
