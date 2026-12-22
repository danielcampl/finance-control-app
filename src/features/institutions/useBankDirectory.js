import { useEffect, useState } from "react";

const API_URL = "https://brasilapi.com.br/api/banks/v1";

const pinLogo = (url) => url?.replace("logos-bancos-br@0/", "logos-bancos-br@0.8.6/") ?? null;

let cache = null;

export default function useBankDirectory() {
    const [banks, setBanks] = useState(cache ?? []);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (cache) return;
        let active = true;

        fetch(API_URL)
            .then((res) => {
                if (!res.ok) throw new Error(`BrasilAPI respondeu ${res.status}`);
                return res.json();
            })
            .then((data) => {
                cache = data.filter((b) => b.code).map((b) => ({ ...b, logo_url: pinLogo(b.logo_url) }));
                if (active) setBanks(cache);
            })
            .catch((err) => {
                console.error("Erro ao carregar a lista de bancos:", err);
                if (active) setError(true);
            });

        return () => {
            active = false;
        };
    }, []);

    return { banks, error, loading: !cache && !error };
}
