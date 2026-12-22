import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    setPersistence,
    browserLocalPersistence,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "lib/firebase";

export const keepSession = () => setPersistence(auth, browserLocalPersistence);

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

export async function getUserProfile(uid) {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? snap.data() : null;
}
