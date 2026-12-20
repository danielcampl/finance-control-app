import { IoArrowDownCircleOutline, IoArrowUpCircleOutline } from "react-icons/io5";
import { MdOutlineAttachMoney } from "react-icons/md";
import { formatBRL } from "lib/format";

export default function FinanceSummary({ income, expense, total }) {
  return (
    <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6">
      {/* Entrada */}
      <div className="card-glow p-4 rounded-xl flex flex-col justify-center items-center md:items-baseline md:justify-normal">
        <div className="flex items-center gap-2 text-success">
          <IoArrowUpCircleOutline size={24} />
          <h4 className="font-semibold">Entrada</h4>
        </div>
        <p className="text-sm md:text-xl font-bold mt-2">{formatBRL(income)}</p>
      </div>

      {/* Saída */}
      <div className="card-glow p-4 rounded-xl flex flex-col justify-center items-center md:items-baseline md:justify-normal">
        <div className="flex items-center gap-2 text-danger">
          <IoArrowDownCircleOutline size={24} />
          <h4 className="font-semibold">Saída</h4>
        </div>
        <p className="text-sm md:text-xl font-bold mt-2">{formatBRL(expense)}</p>
      </div>

      {/* Total */}
      <div className="card-glow p-4 rounded-xl flex flex-col justify-center items-center md:items-baseline md:justify-normal">
        <div className="flex items-center gap-2 text-accent">
          <MdOutlineAttachMoney size={24} />
          <h4 className="font-semibold">Total</h4>
        </div>
        <p className="text-sm md:text-xl font-bold mt-2">{formatBRL(total)}</p>
      </div>
    </div>
  );
}
