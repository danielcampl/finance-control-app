import { useNavigate } from "react-router-dom";
import { useBanks } from "features/expenses/useBanks";
import BankCreator from "features/expenses/BankCreator";
import BankLogo from "features/institutions/BankLogo";
import { ChevronRight } from "lucide-react";

export default function BankList() {
  const navigate = useNavigate();
  const { banks } = useBanks();

  return (
    <div className="flex flex-col gap-4 md:gap-6 w-full">
      <BankCreator banks={banks} />
      
      {/* Mapeia todas as abas de bancos que foram criados e mostra na tela */}
      <div className="flex gap-4 flex-wrap items-center justify-center">
        {banks.map((bank) => (
          <button
            key={bank.id}
            type="button"
            onClick={() => navigate(bank.path)}
            className="card-glow w-full h-[130px] sm:w-[200px] md:w-[270px] md:h-[160px] p-4 md:p-5 flex flex-col justify-between text-left text-ink"
          >
            <BankLogo bank={bank} />
            <span className="flex items-end justify-between gap-3">
              <span className="text-base md:text-lg font-semibold">{bank.name}</span>
              <span className="flex items-center gap-1 text-sm text-ink-muted">
                Ver fatura <ChevronRight size={16} />
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
