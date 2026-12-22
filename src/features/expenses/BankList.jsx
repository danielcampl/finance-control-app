import { useNavigate } from "react-router-dom";
import { useBanks } from "features/expenses/useBanks";
import BankCreator from "features/expenses/BankCreator";
import BankLogo from "features/institutions/BankLogo";
import { ChevronRight } from "lucide-react";

export default function BankList() {
  const navigate = useNavigate();
  const { banks } = useBanks();

  return (
    <div className="flex flex-col gap-4 md:gap-8 w-full">
      <BankCreator banks={banks} />
      
      {/* Mapeia todas as abas de bancos que foram criados e mostra na tela */}
      <div className="flex gap-4 md:gap-6 flex-wrap items-center justify-center">
        {banks.map((bank) => (
          <button
            key={bank.id}
            type="button"
            onClick={() => navigate(bank.path)}
            className="card-glow w-full h-[150px] sm:w-[220px] md:w-[340px] md:h-[200px] p-5 md:p-6 flex flex-col justify-between text-left text-ink"
          >
            <BankLogo bank={bank} />
            <span className="flex items-end justify-between gap-3">
              <span className="text-lg md:text-xl font-semibold">{bank.name}</span>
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
