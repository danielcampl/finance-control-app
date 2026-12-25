import { Routes, Route } from "react-router-dom";
import Sidebar, { SidebarItem } from "components/layout/Sidebar";
import {
  CircleQuestionMark,
  DollarSign,
  UserRound,
  ChartNoAxesCombined,
  LayoutDashboard,
  Target,
  Bell,
} from "lucide-react";

import routes from "app/routes";
import { useState } from "react";
import UserModal from "features/user/UserModal";
import HelpModal from "features/help/HelpModal";
import { useReminders } from "features/reminders/useReminders";

export default function DashboardLayout() {
  const [userOpen, setUserOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const { pendingCount } = useReminders();

  const icons = {
    Painel: <LayoutDashboard size={20} />,
    Gastos: <DollarSign size={20} />,
    Investimentos: <ChartNoAxesCombined size={20} />,
    Metas: <Target size={20} />,
    Lembretes: <Bell size={20} />,
    Usuário: <UserRound size={20} />,
    Ajuda: <CircleQuestionMark size={20} />,
  };

  return (
    <section className="flex flex-col md:flex-row gap-4 p-4 min-h-screen">
      <Sidebar>
        {routes.map((page) => (
          <SidebarItem
            key={page.path}
            icon={icons[page.name]}
            text={page.name}
            badge={page.name === "Lembretes" ? pendingCount : undefined}
            to={`/dashboard/${page.path.replace("/*", "")}`} // páginas dashboard logadas
          />
        ))}
        <SidebarItem
          icon={icons["Usuário"]}
          text="Usuário"
          onClick={() => setUserOpen(true)} // direciona para o modal do user
        />
        <SidebarItem
          icon={icons["Ajuda"]}
          text="Ajuda"
          onClick={() => setHelpOpen(true)} // direciona para o modal de ajuda
        />
      </Sidebar>

      <Routes>
        {routes.map((page) => (
          <Route key={page.path} path={page.path} element={page.element} name={page.name}>
            {page.children?.map((child) => (
              <Route
                key={child.path}
                path={child.path}
                element={child.element}
                name={page.name}
              />
            ))}
          </Route>
        ))}
      </Routes>

      <UserModal open={userOpen} onClose={() => setUserOpen(false)} />

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </section>
  );
}
