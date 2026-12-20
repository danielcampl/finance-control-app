import { IoTrashBinSharp, IoArrowDownCircleOutline, IoArrowUpCircleOutline } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import { formatBRL } from "lib/format";

// Versão para telas pequenas da linha da tabela (TransactionRow)
export default function TransactionCard({ item, onDelete, onEdit }) {
  const installments =
    !item.installments || item.installments === "À Vista"
      ? "À\u00A0vista"
      : `${item.paid ?? 1}/${parseInt(item.installments, 10)}`;

  return (
    <li className="py-3 flex items-center gap-3 border-b border-line last:border-b-0">
      {item.type === "saida" ? (
        <IoArrowDownCircleOutline size={22} className="text-danger shrink-0" />
      ) : (
        <IoArrowUpCircleOutline size={22} className="text-success shrink-0" />
      )}

      <div className="flex-1 min-w-0">
        <p className="font-medium break-words">{item.desc}</p>
        <p className="text-xs text-ink-muted">
          {new Date(item.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" })} · {item.payment} · {installments}
        </p>
        <p className="font-semibold">{formatBRL(item.amount)}</p>
      </div>

      <div className="flex shrink-0">
        <button type="button" onClick={() => onEdit(item.id, item)} aria-label={`Editar ${item.desc}`} className="p-3 text-ink-muted">
          <FaEdit size={18} />
        </button>
        <button type="button" onClick={() => onDelete(item.id)} aria-label={`Apagar ${item.desc}`} className="p-3 text-danger">
          <IoTrashBinSharp size={18} />
        </button>
      </div>
    </li>
  );
}
