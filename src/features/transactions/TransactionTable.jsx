import { useAuth } from "features/auth/useAuth";
import { deleteTransaction } from "features/transactions/transactionsService";
import TransactionRow from "features/transactions/TransactionRow";
import TransactionCard from "features/transactions/TransactionCard";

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
    <div className="w-full lg:max-h-[390px] mx-auto px-4 py-1 lg:py-4 panel-glass text-ink rounded-lg">
      {/* Telas pequenas: lista */}
      <ul className="lg:hidden">
        {sorted.length === 0 && (
          <li className="py-3 text-sm text-ink-muted">Nenhum lançamento em aberto.</li>
        )}
        {sorted.map((item) => (
          <TransactionCard key={item.id} item={item} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </ul>

      {/* Telas grandes: tabela */}
      <div className="hidden lg:block max-h-[290px] overflow-y-auto overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 bg-surface text-ink-muted">
            <tr>
              <th className="w-[10%] pb-2 border-b border-line">Pagamento</th>
              <th className="w-[30%] pb-2 border-b border-line">Descrição</th>
              <th className="w-[10%] pb-2 border-b border-line">Valor</th>
              <th className="w-[10%] pb-2 border-b border-line">Parcelas</th>
              <th className="w-[10%] pb-2 border-b border-line">Pagas</th>
              <th className="w-[10%] pb-2 border-b border-line">Data</th>
              <th className="w-[10%] pb-2 border-b border-line">Tipo</th>
              <th className="w-[5%] pb-2 border-b border-line"></th>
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
