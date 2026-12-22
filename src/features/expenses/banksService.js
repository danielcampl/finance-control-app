import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db } from "lib/firebase";
import { bankIdFromName } from "features/institutions/institutions";

// nao sera possivel alterar
export const PIX_BANK = {
    id: "pix",
    name: "Pix",
    src: "/images/cards/pixcard.png",
    path: "/dashboard/gastos/pix",
};

export const banksCollection = (uid) => collection(db, "users", uid, "banks");

export function createBank(uid, bank) {
    const id = bankIdFromName(bank.name);
    return setDoc(doc(db, "users", uid, "banks", id), {
        id,
        name: bank.name,
        code: bank.code ?? null,
        logo: bank.logo_url ?? null,
        path: `/dashboard/gastos/${id}`,
    });
}

export function deleteBank(uid, id) {
    if (id === PIX_BANK.id) throw new Error("O banco Pix não pode ser apagado.");
    return deleteDoc(doc(db, "users", uid, "banks", id));
}
