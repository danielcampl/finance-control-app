import { IoTrashBinSharp } from "react-icons/io5";
import { isDue } from "features/reminders/reminderDates";

export default function ReminderRow({ item, onDelete }) {
  return (
    <tr className="border-b border-line">
      {/* Descrição */}
      <td className="py-2 break-all">{item.desc}</td>

      {/* Valor */}
      <td className="py-2 break-all">{item.amount}</td>

      {/* Categoria */}
      <td className="py-2 text-start">{item.category}</td>

      {/* Data */}
      <td className="py-2 text-start">
        <span className={`px-2 py-0.5 rounded-md ${isDue(item) ? "bg-danger/15 text-danger font-medium" : ""}`}>
          {new Date(item.date).toLocaleDateString("pt-BR")}
        </span>
      </td>

      {/* Ações */}
      <td>
        <div className="flex justify-center gap-3">
          <IoTrashBinSharp
            onClick={() => onDelete(item.id)}
            className="w-4 h-4 text-danger cursor-pointer hover:opacity-70 transition"
          />
        </div>
      </td>
    </tr>
  );
}
