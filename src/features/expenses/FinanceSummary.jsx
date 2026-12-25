import { IoArrowDownCircleOutline, IoArrowUpCircleOutline } from "react-icons/io5";
import { MdOutlineAttachMoney } from "react-icons/md";
import { formatBRL } from "lib/format";

export default function FinanceSummary({ income, expense, total }) {
  return (
    <div className="grid w-full grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-4">
      {/* Entrada */}
      <div className="card-glow p-3 md:p-4 rounded-xl flex lg:flex-col items-center justify-between lg:items-baseline lg:justify-normal">
        <div className="flex items-center gap-2 text-success">
          <IoArrowUpCircleOutline size={20} />
          <h4 className="font-semibold">Entrada</h4>
        </div>
        <p className="text-base lg:text-lg font-bold lg:mt-1">{formatBRL(income)}</p>
      </div>

      {/* Saída */}
      <div className="card-glow p-3 md:p-4 rounded-xl flex lg:flex-col items-center justify-between lg:items-baseline lg:justify-normal">
        <div className="flex items-center gap-2 text-danger">
          <IoArrowDownCircleOutline size={20} />
          <h4 className="font-semibold">Saída</h4>
        </div>
        <p className="text-base lg:text-lg font-bold lg:mt-1">{formatBRL(expense)}</p>
      </div>

      {/* Total */}
      <div className="card-glow p-3 md:p-4 rounded-xl flex lg:flex-col items-center justify-between lg:items-baseline lg:justify-normal">
        <div className="flex items-center gap-2 text-accent">
          <MdOutlineAttachMoney size={20} />
          <h4 className="font-semibold">Total</h4>
        </div>
        <p className="text-base lg:text-lg font-bold lg:mt-1">{formatBRL(total)}</p>
      </div>
    </div>
  );
}
