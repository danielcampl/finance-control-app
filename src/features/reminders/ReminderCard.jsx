import { IoTrashBinSharp } from "react-icons/io5";
import { formatBRL } from "lib/format";
import { isDue } from "features/reminders/reminderDates";

export default function ReminderCard({ item, onDelete, onEdit }) {
  return (
    <li className="py-3 flex items-center gap-2 sm:gap-3 border-b border-line last:border-b-0">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm sm:text-base break-words">{item.desc}</p>
        <p className="text-xs text-ink-muted truncate">
          <span className={`px-1.5 py-0.5 rounded ${isDue(item) ? "bg-danger/15 text-danger font-medium" : ""}`}>
            {new Date(item.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" })}
          </span>
          {[item.category, item.payment].filter(Boolean).map((text) => ` · ${text}`).join("")}
        </p>
        <p className="font-semibold text-sm sm:text-base">{formatBRL(item.amount)}</p>
      </div>

      <div className="flex shrink-0">
        <button type="button" onClick={() => onDelete(item.id)} aria-label={`Apagar ${item.desc}`} className="p-2.5 text-danger">
          <IoTrashBinSharp size={16} />
        </button>
      </div>
    </li>
  );
}
