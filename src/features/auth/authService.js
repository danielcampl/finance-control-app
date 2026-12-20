import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    setPersistence,
    browserLocalPersistence,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "lib/firebase";

// Mantém o usuário logado após fechar o navegador
export const keepSession = () => setPersistence(auth, browserLocalPersistence);

// Login com Google e salva/atualiza o perfil em users/{uid}
export async function loginWithGoogle() {
    const { user } = await signInWithPopup(auth, new GoogleAuthProvider());

    await setDoc(
        doc(db, "users", user.uid),
        {
            name: user.displayName,
            email: user.email,
            photo: user.photoURL,
            lastLogin: new Date(),
        },
        { merge: true }
    );

    return user;
}

export const logout = () => signOut(auth);

// Perfil salvo no Firestore (nome, email, foto, último login)
export async function getUserProfile(uid) {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? snap.data() : null;
}
