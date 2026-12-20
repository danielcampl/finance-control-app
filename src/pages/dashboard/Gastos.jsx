import { Outlet, useMatch } from "react-router-dom";
import {
  Card,
  CardBody,
} from "@material-tailwind/react";

import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";
import BankList from "features/banks/BankList";
// import { useBanks } from "features/banks/useBanks";

export default function Gastos() {
  const match = useMatch("/dashboard/gastos/:bankId");
  const bankId = match?.params.bankId;

  // const { bankNames } = useBanks();
  // const bankName = bankId ? bankNames[bankId] ?? bankId : null;

  return (
    <Card className="bg-transparent text-ink shadow-none rounded-none px-0 lg:px-10 xl:px-44 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-4 md:gap-6">
      <Header />
      {/* <Header title={`Gastos${bankName ? " " + bankName : ""}`} /> */}

      <CardBody className="w-full flex-1 p-0 flex flex-col gap-6">
        {!bankId ? <BankList /> : <Outlet />}
      </CardBody>

      <Footer />
    </Card>
  );
}
