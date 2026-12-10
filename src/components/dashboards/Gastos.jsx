import { Outlet, useMatch } from "react-router-dom";
import {
  Card,
  CardBody,
} from "@material-tailwind/react";

import { Footer } from "components/Footer";
import Header from "components/Header";
import GastosCards from "components/card/GastosCards";

export default function Gastos() {
  const match = useMatch("/dashboard/gastos/:bankId");
  const bankId = match?.params.bankId;

  // Mapa só para nomes de exibição; fallback usa o próprio id
  const bankNames = {
    nubank: "Nubank",
    inter: "Inter",
    amazon: "Amazon Bradescard",
    itau: "Itau",
    mercadopago: "Mercado Pago",
    santander: "Santander",
    picpay: "Picpay",
    c6: "C6",
    pix: "Pix",
  };

  const bankName = bankId ? bankNames[bankId] ?? bankId : null;

  return (
    <Card className="min-h-screen w-full bg-[#463F3A] to-gray-300 p-6 md:p-10 flex flex-col">
      <Header title={`Gastos${bankName ? " " + bankName : ""}`} />

      <CardBody className="w-full flex-1 flex flex-col gap-4 overflow-y-auto">
        {!bankId ? <GastosCards /> : <Outlet />}
      </CardBody>

      <Footer />
    </Card>
  );
}
