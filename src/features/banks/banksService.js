import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db } from "lib/firebase";

// nao sera possivel alterar
export const PIX_BANK = {
    id: "pix",
    name: "Pix",
    src: "/images/cards/pixcard.png",
    path: "/dashboard/gastos/pix",
};

const LOGO_IDS = ["pix", "amazon"]; // Apenas essas comuns nao existem imagem na API

export const bankLogo = (id) => (LOGO_IDS.includes(id) ? `/images/banks/${id}.svg` : null);

export const banksCollection = (uid) => collection(db, "users", uid, "banks");

export const bankIdFromName = (name) =>
    name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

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
