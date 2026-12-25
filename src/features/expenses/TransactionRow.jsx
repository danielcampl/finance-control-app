import {
  IoTrashBinSharp,
  IoArrowDownCircleOutline,
  IoArrowUpCircleOutline,
} from "react-icons/io5";
import { FaEdit } from "react-icons/fa";

export default function TransactionRow({ item, onDelete, onEdit }) {
  return (
    <tr className="border-b border-line">
      {/* Pagamento */}
      <td className="py-3 break-all">{item.payment}</td>

      {/* Descrição */}
      <td className="py-3 break-all">{item.desc}</td>

      {/* Valor */}
      <td className="py-3 break-all">{item.amount}</td>

      {/* Parcelas */}
      <td className="py-3 text-start">{item.installments}</td>

      {/* Parcelas Pagas */}
      <td className="py-3 text-start">{item.paid}</td>

      {/* Data */}
      <td className="py-3 text-start">
        {new Date(item.date).toLocaleDateString("pt-BR")}
      </td>

      <td>
        {item.type === "saida" ? (
          <IoArrowDownCircleOutline className="text-danger w-5 h-5" />
        ) : (
          <IoArrowUpCircleOutline className="text-success w-5 h-5" />
        )}
      </td>

      {/* Ações */}
      <td>
        <div className="flex justify-center gap-3">
          <IoTrashBinSharp
            onClick={() => onDelete(item.id)}
            className="w-4 h-4 text-danger cursor-pointer hover:opacity-70 transition"
          />
          <FaEdit
            onClick={() =>
              onEdit(item.id, {
                desc: item.desc,
                amount: item.amount,
                payment: item.payment,
                installments: item.installments,
                paid: item.paid,
                type: item.type,
                date: item.date,
              })
            }
            className="w-4 h-4 text-ink-muted cursor-pointer hover:text-accent transition"
          />
        </div>
      </td>
    </tr>
  );
}
