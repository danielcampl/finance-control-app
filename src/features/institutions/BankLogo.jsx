import { QrCode } from "lucide-react";
import { bankLogo, PIX_BANK } from "features/expenses/banksService";
import { useState } from "react";

// obrigado Claude novamente
export default function BankLogo({ bank, size = "md" }) {
    const [failedLogo, setFailedLogo] = useState(null);
    const logo = bank.logo ?? bankLogo(bank.id);
    const failed = logo === failedLogo;
    const box = size === "sm" ? "w-6 h-6 rounded-md p-0.5" : "w-14 h-14 rounded-xl p-2";

    if (logo && !failed) {
        return (
            <span className={`${box} shrink-0 bg-white flex items-center justify-center shadow-sm`}>
                <img
                    src={logo}
                    alt=""
                    loading="lazy"
                    onError={() => setFailedLogo(logo)}
                    className="w-full h-full object-contain"
                />
            </span>
        );
    }

    return (
        <span
            className={`${box} shrink-0 bg-accent/15 text-accent font-bold flex items-center justify-center ${size === "sm" ? "text-xs" : "text-2xl"}`}
        >
            {bank.id === PIX_BANK.id ? <QrCode size={size === "sm" ? 14 : 26} /> : bank.name?.charAt(0).toUpperCase()}
        </span>
    );
}
