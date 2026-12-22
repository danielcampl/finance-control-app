import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "lib/firebase";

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
