import { useEffect, useMemo, useState } from "react";
import { onSnapshot, query, where } from "firebase/firestore";
import { useAuth } from "features/auth/useAuth";
import { transactionsCollection } from "features/transactions/transactionsService";

// Lançamentos do usuário em tempo real.
//   bankId:   filtra por banco (opcional)
//   onlyOpen: esconde os já quitados (fatura em aberto)
export function useTransactions({ bankId, onlyOpen = false } = {}) {
    const { user, loading: authLoading } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            setTransactions([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        const col = transactionsCollection(user.uid);
        const q = bankId ? query(col, where("bankId", "==", bankId)) : col;

        return onSnapshot(
            q,
            (snapshot) => {
                setTransactions(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
                setLoading(false);
            },
            (error) => {
                console.error("Erro ao carregar lançamentos:", error);
                setLoading(false);
            }
        );
    }, [user, authLoading, bankId]);

    const visible = useMemo(
        () => (onlyOpen ? transactions.filter((t) => !t.settled) : transactions),
        [transactions, onlyOpen]
    );

    return { transactions: visible, loading, user };
}
