import { useAuth } from "features/auth/useAuth";
import { createBank } from "features/expenses/banksService";
import InstitutionPicker from "features/institutions/InstitutionPicker";

// Bancos mais usados - colocar em grupos separados para facilitar meu acesso
const COMMON_BANKS = [
    { code: 260, label: "Nubank" },
    { code: 341, label: "Itaú" },
    { code: 237, label: "Bradesco" },
    { code: 1, label: "Banco do Brasil" },
    { code: 104, label: "Caixa" },
    { code: 33, label: "Santander" },
    { code: 77, label: "Inter" },
    { code: 336, label: "C6" },
    { code: 380, label: "PicPay" },
    { code: 323, label: "Mercado Pago" },
    { code: 290, label: "PagBank" },
    { code: 63, label: "Amazon" },
];

export default function BankCreator() {
    const { user } = useAuth();

    // cria a aba do banco selecionado a partir da base de dados do proprio banco escolhido
    const handleCreateBank = async (bank) => {
        if (!user) return;
        await createBank(user.uid, bank);
    };

    return (
        <div className="relative z-10 p-4 panel-glass rounded-md text-ink flex flex-col gap-4">
            <h1 className="text-xl sm:text-2xl md:text-3xl tracking-tight leading-tight">
                <span className="font-medium text-ink-muted text-lg md:text-xl">Gerenciar Bancos</span>
            </h1>
            <InstitutionPicker common={COMMON_BANKS} onAdd={handleCreateBank} />
        </div>
    );
}
