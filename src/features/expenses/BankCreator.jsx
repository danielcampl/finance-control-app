import { useMemo, useState } from "react";
import Select from "react-select";
import { selectTheme } from "styles/theme";
import { useAuth } from "features/auth/useAuth";
import { bankIdFromName, createBank } from "features/expenses/banksService";
import useBankDirectory from "features/institutions/useBankDirectory";
import BankLogo from "features/institutions/BankLogo";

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

// função para corrigir os nomes
const toOption = (bank, label = bank.name) => ({ value: bank.code, label, bank });

export default function BankCreator() {
    const { user } = useAuth();

    // Puxa a API com o nome de +400 bancos diferentes - nao usarei nem 2%
    const { banks: directory, error, loading } = useBankDirectory();
    const [selected, setSelected] = useState(null);

    // useMemo passará pela lista de 1 zilhão de bancos apenas 1 vez sem repetir e bugar qualquer outra função
    const options = useMemo(() => {
        if (!directory.length) {
            return COMMON_BANKS.map((c) => toOption({ code: c.code, name: c.label, logo_url: null }, c.label));
        }

        const byCode = new Map(directory.map((b) => [b.code, b]));
        const commonCodes = new Set(COMMON_BANKS.map((c) => c.code));

        // divisao de grupos dos bancos no select inp
        return [
            {
                label: "Mais usados",
                options: COMMON_BANKS.filter((c) => byCode.has(c.code)).map((c) => toOption(byCode.get(c.code), c.label)),
            },
            {
                label: "Todos os bancos",
                options: directory.filter((b) => !commonCodes.has(b.code)).map((b) => toOption(b)),
            },
        ];
    }, [directory]);

    // cria a aba do banco selecionado a partir da base de dados do proprio banco escolhido
    const handleCreateBank = async () => {
        if (!user) return;
        if (!selected) return alert("Escolha um banco!");
        try {
            await createBank(user.uid, { ...selected.bank, name: selected.label });
            setSelected(null);
        } catch (err) {
            console.error("Erro ao adicionar banco:", err);
        }
    };

    return (
        <div className="relative z-10 p-4 panel-glass rounded-md text-ink flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Gerenciar Bancos</h2>

            <div className="flex gap-2">
                <Select
                    className="flex-1 min-w-0 md:max-w-xs"
                    placeholder="Buscar banco"
                    noOptionsMessage={() => "Nenhum banco encontrado"}
                    loadingMessage={() => "Carregando bancos..."}
                    isLoading={loading}
                    theme={selectTheme}
                    options={options}
                    value={selected}
                    onChange={setSelected}
                    formatOptionLabel={(option) => (
                        <span className="flex items-center gap-2">
                            <BankLogo
                                bank={{ id: bankIdFromName(option.label), name: option.label, logo: option.bank.logo_url }}
                                size="sm"
                            />
                            {option.label}
                        </span>
                    )}
                />
                <button type="button" onClick={handleCreateBank} className="btn-glow px-4 rounded">
                    Adicionar
                </button>
            </div>
            {/* Bancos comuns sempre como padrao */}
            {error && (
                <p className="text-sm text-ink-muted">
                    Não foi possível carregar a lista completa. Mostrando só os bancos mais usados.
                </p>
            )}
        </div>
    );
}
