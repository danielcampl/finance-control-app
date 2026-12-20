import { Banco, Gastos, Investimentos, Painel, Lembretes, Metas } from "pages/dashboard";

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
        element: <Banco />,
      },
    ],
  },
  {
    name: "Investimentos",
    path: "investimentos",
    element: <Investimentos />,
  },
  {
    name: "Metas",
    path: "metas",
    element: <Metas />,
  },
  {
    name: "Lembretes",
    path: "lembretes",
    element: <Lembretes />,
  },
];

export default routes;