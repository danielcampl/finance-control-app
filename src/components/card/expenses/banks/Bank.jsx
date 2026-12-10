import { auth, db } from "../../../../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { CardBody } from "@material-tailwind/react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";

import Description from "../Description";

export default function Bank() {
  const navigate = useNavigate();
  const { bankId } = useParams(); // pega "amazon", "nubank", etc. da URL

  const handleAddTransaction = async (transaction) => {
    const user = auth.currentUser;
    if (!user) return;

    const col = collection(db, "users", user.uid, "transactions");

    await addDoc(col, {
      ...transaction,
      bankId,
      userId: user.uid,
    });
  };

  const handleBack = () => {
    navigate("/dashboard/gastos");
  };

  return (
    <>
      <button
        onClick={handleBack}
        className="w-20 text-sm flex items-center gap-2 p-2 border rounded hover:bg-gray-100"
      >
        <FiArrowLeft size={15} />
        Voltar
      </button>

      <CardBody>
        <Description onAdd={handleAddTransaction} bankId={bankId} />
      </CardBody>
    </>
  );
}