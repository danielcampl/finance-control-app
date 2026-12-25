import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "lib/firebase";

export const remindersCollection = (uid) => collection(db, "users", uid, "reminders");
const reminderRef = (uid, id) => doc(db, "users", uid, "reminders", id);

export const addReminder = (uid, data) => addDoc(remindersCollection(uid), data);

export const updateReminder = (uid, id, data) => updateDoc(reminderRef(uid, id), data);

export const deleteReminder = (uid, id) => deleteDoc(reminderRef(uid, id));