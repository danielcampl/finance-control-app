import { useState } from "react";
import Select from "react-select";
import { selectTheme } from "styles/theme";
import { useAuth } from "features/auth/useAuth";
import { createBank } from "features/banks/banksService";

const options = [
    { name: "Nubank", label: "Nubank" },
    { name: "Inter", label: "Inter" },
    { name: "Itau", label: "Itau" },
    { name: "Amazon", label: "Amazon" },
    { name: "MercadoPago", label: "Mercado Pago" },
    { name: "Santander", label: "Santander" },
    { name: "Picpay", label: "Picpay" },
    { name: "C6", label: "C6" },
];

export default function BankCreator() {
    const { user } = useAuth();
    const [name, setName] = useState(null);

    const handleCreateBank = async () => {
        if (!user) return;
        if (!name) return alert("Digite o nome do banco!");
        await createBank(user.uid, name);
        setName(null);
    };

    return (
        <div className="relative z-10 p-4 panel-glass rounded-md text-ink flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Gerenciar Bancos</h2>

            {/* Select para criar um banco já existente na base de dados */}
            <div className="flex gap-2">
                <Select
                    className="flex-1 min-w-0 md:max-w-xs"
                    placeholder="Nome do banco"
                    theme={selectTheme}
                    options={options}
                    value={options.find((option) => option.name === name) || null}
                    onChange={(selectedOption) => setName(selectedOption.name)}
                />
                <button onClick={handleCreateBank} className="btn-glow px-4 rounded">
                    Adicionar
                </button>
            </div>
        </div>
    );
}
