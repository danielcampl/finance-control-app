import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "lib/firebase";

// Usuário logado. `loading` fica true até o Firebase confirmar a sessão,
// assim as telas não tratam um refresh como "deslogado".
export function useAuth() {
    const [user, setUser] = useState(auth.currentUser);
    const [loading, setLoading] = useState(!auth.currentUser);

    useEffect(
        () =>
            onAuthStateChanged(auth, (currentUser) => {
                setUser(currentUser);
                setLoading(false);
            }),
        []
    );

    return { user, loading };
}
