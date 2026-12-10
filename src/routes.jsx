import { Bank } from "components/card/expenses/banks";
import { Ajuda, Gastos, Investimentos, Painel, Usuario } from "components/dashboards";

const routes = [
  {
    name: "Painel",
    path: "painel",
    element: <Painel />,
  },
  {
    name: "Gastos",
    path: "gastos",
    element: <Gastos />,
    children: [
      {
        name: "Banco",
        path: ":bankId",
        element: <Bank />,
      },
    ],
  },
  {
    name: "Investimentos",
    path: "investimentos",
    element: <Investimentos />,
  },
  {
    name: "Usuário",
    path: "usuario",
    element: <Usuario />,
  },
  {
    name: "Ajuda",
    path: "ajuda",
    element: <Ajuda />,
  },
];

export default routes;