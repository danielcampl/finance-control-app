import { useMemo, useState } from "react";
import Select from "react-select";
import { selectTheme } from "styles/theme";
import { bankIdFromName } from "features/institutions/institutions";
import useBankDirectory from "features/institutions/useBankDirectory";
import BankLogo from "features/institutions/BankLogo";

// função para corrigir os nomes
const toOption = (bank, label = bank.name) => ({ value: bank.code, label, bank });

export default function InstitutionPicker({ common, onAdd, placeholder = "Buscar banco", allLabel = "Todos os bancos" }) {
    // Puxa a API com o nome de +400 bancos diferentes - nao usarei nem 2%
    const { banks: directory, error, loading } = useBankDirectory();
    const [selected, setSelected] = useState(null);

    // useMemo passará pela lista de 1 zilhão de bancos apenas 1 vez sem repetir e bugar qualquer outra função
    const options = useMemo(() => {
        if (!directory.length) {
            return common.map((c) => toOption({ code: c.code, name: c.label, logo_url: null }, c.label));
        }

        const byCode = new Map(directory.map((b) => [b.code, b]));
        const commonCodes = new Set(common.map((c) => c.code));

        // divisao de grupos dos bancos no select inp
        return [
            {
                label: "Mais usados",
                options: common.filter((c) => byCode.has(c.code)).map((c) => toOption(byCode.get(c.code), c.label)),
            },
            {
                label: allLabel,
                options: directory.filter((b) => !commonCodes.has(b.code)).map((b) => toOption(b)),
            },
        ];
    }, [directory, common, allLabel]);

    const handleAdd = async () => {
        if (!selected) return alert("Escolha uma instituição!");
        try {
            await onAdd({ ...selected.bank, name: selected.label });
            setSelected(null);
        } catch (err) {
            console.error("Erro ao adicionar instituição:", err);
        }
    };

    return (
        <>
            <div className="flex gap-2">
                <Select
                    className="flex-1 min-w-0 md:max-w-xs"
                    placeholder={placeholder}
                    noOptionsMessage={() => "Nenhuma instituição encontrada"}
                    loadingMessage={() => "Carregando..."}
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
                <button type="button" onClick={handleAdd} className="btn-glow px-4 rounded">
                    Adicionar
                </button>
            </div>
            {/* Bancos comuns sempre como padrao */}
            {error && (
                <p className="text-sm text-ink-muted">
                    Não foi possível carregar a lista completa. Mostrando só os mais usados.
                </p>
            )}
        </>
    );
}
