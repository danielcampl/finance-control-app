import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "lib/firebase";

export const transactionsCollection = (uid) => collection(db, "users", uid, "transactions");
const transactionRef = (uid, id) => doc(db, "users", uid, "transactions", id);

export const addTransaction = (uid, data) => addDoc(transactionsCollection(uid), data);

export const updateTransaction = (uid, id, data) => updateDoc(transactionRef(uid, id), data);

export const deleteTransaction = (uid, id) => deleteDoc(transactionRef(uid, id));

export async function payBill(uid, transactions) {
    const settle = { settled: true, settledAt: new Date().toISOString() };

    for (const t of transactions) {
        if (t.installments === "À Vista") {
            await updateTransaction(uid, t.id, settle);
            continue;
        }

        const total = parseInt(t.installments.replace("x", ""), 10);
        const paid = parseInt(t.paid || "1", 10);

        if (paid < total) {
            await updateTransaction(uid, t.id, { paid: (paid + 1).toString() });
        } else {
            await updateTransaction(uid, t.id, settle);
        }
    }
}

export function summarize(transactions) {
    let income = 0;
    let expense = 0;
    transactions.forEach((t) => {
        if (t.type === "entrada") income += Number(t.amount) || 0;
        else if (t.type === "saida") expense += Number(t.amount) || 0;
    });
    return { income, expense, total: income - expense };
}
