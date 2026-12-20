import { useNavigate } from "react-router-dom";
import { useBanks } from "features/banks/useBanks";
import BankCreator from "features/banks/BankCreator";

// Gerenciador de bancos + cartões clicáveis de cada banco
export default function BankList() {
  const navigate = useNavigate();
  const { banks } = useBanks();

  return (
    <div className="flex flex-col gap-4 md:gap-8 w-full">
      <BankCreator banks={banks} />

      <div className="flex gap-4 md:gap-6 flex-wrap items-center justify-center">
        {banks.map((bank) => (
          <div
            key={bank.id}
            className="relative card-glow rounded-md cursor-pointer w-full h-[190px] sm:w-[220px] sm:h-[140px] md:w-[340px] md:h-[200px] flex items-center justify-center text-white font-semibold"
            style={{
              backgroundImage: `url(${bank.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            onClick={() => navigate(bank.path)}
          >
            <div className="absolute inset-0 bg-black/40 rounded-2xl" />
            <span className="relative z-10">{bank.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
