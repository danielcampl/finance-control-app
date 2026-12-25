import { QrCode } from "lucide-react";
import { bankLogo } from "features/institutions/institutions";
import { useState } from "react";

// obrigado Claude novamente
export default function BankLogo({ bank, size = "md" }) {
    const [failedLogo, setFailedLogo] = useState(null);
    const logo = bank.logo ?? bankLogo(bank.id);
    const failed = logo === failedLogo;
    const box = {
        sm: "w-6 h-6 rounded-md p-0.5",
        base: "w-9 h-9 md:w-10 md:h-10 rounded-lg p-1",
        md: "w-14 h-14 rounded-xl p-2",
    }[size];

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
            className={`${box} shrink-0 bg-accent/15 text-accent font-bold flex items-center justify-center ${{ sm: "text-xs", base: "text-lg", md: "text-2xl" }[size]}`}
        >
            {bank.id === "pix" ? <QrCode size={{ sm: 14, base: 20, md: 26 }[size]} /> : bank.name?.charAt(0).toUpperCase()}
        </span>
    );
}
