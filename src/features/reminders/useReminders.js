import { useEffect, useState } from "react";
import { onSnapshot } from "firebase/firestore";
import { useAuth } from "features/auth/useAuth";
import { remindersCollection } from "features/reminders/remindersService";
import { isDue } from "features/reminders/reminderDates";

export function useReminders() {
    const { user, loading: authLoading } = useAuth();
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            setReminders([]);
            setLoading(false);
            return;
        }

        return onSnapshot(
            remindersCollection(user.uid),
            (snapshot) => {
                setReminders(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
                setLoading(false);
            },
            (error) => {
                console.error("Erro ao carregar lembretes:", error);
                setLoading(false);
            }
        );
    }, [user, authLoading]);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const pendingCount = reminders.filter(isDue).length;

    return { reminders, pendingCount, loading };
}
