import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db } from "lib/firebase";

// Bancos ficam em users/{uid}/banks. O Pix existe sempre e não pode ser apagado.

export const PIX_BANK = {
    id: "pix",
    name: "Pix",
    src: "/images/cards/pixcard.png",
    path: "/dashboard/gastos/pix",
};

export const banksCollection = (uid) => collection(db, "users", uid, "banks");

export const bankIdFromName = (name) => name.toLowerCase().replace(/\s+/g, "");

export function createBank(uid, name) {
    const id = bankIdFromName(name);
    return setDoc(doc(db, "users", uid, "banks", id), {
        id,
        name,
        src: `/images/cards/${id}card.png`,
        path: `/dashboard/gastos/${id}`,
    });
}

export function deleteBank(uid, id) {
    if (id === PIX_BANK.id) throw new Error("O banco Pix não pode ser apagado.");
    return deleteDoc(doc(db, "users", uid, "banks", id));
}
