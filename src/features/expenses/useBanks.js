import { useEffect, useMemo, useState } from "react";
import { onSnapshot } from "firebase/firestore";
import { useAuth } from "features/auth/useAuth";
import { PIX_BANK, banksCollection } from "features/expenses/banksService";

export function useBanks() {
    const { user, loading: authLoading } = useAuth();
    const [banks, setBanks] = useState([PIX_BANK]);

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            setBanks([PIX_BANK]);
            return;
        }

        return onSnapshot(banksCollection(user.uid), (snapshot) => {
            const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
            if (!data.some((b) => b.id === PIX_BANK.id)) data.unshift(PIX_BANK);
            setBanks(data);
        });
    }, [user, authLoading]);

    const bankNames = useMemo(
        () => Object.fromEntries(banks.map((b) => [b.id, b.name || b.id])),
        [banks]
    );

    return { banks, bankNames, user };
}
