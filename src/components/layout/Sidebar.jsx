import { useNavigate, useLocation } from "react-router-dom";
import { LogOut } from "lucide-react";
import { logout } from "features/auth/authService";

import Logo from "components/ui/Logo";

export default function Sidebar({ children }) {
    const navigate = useNavigate();

    // Encerra a sessão e volta para a página inicial
    const handleLogout = async () => {
        try {
            await logout();
            navigate("/", { replace: true });
        } catch (error) {
            console.error("Erro ao sair:", error);
        }
    };

    return (
        <aside
            className="w-full h-20 md:w-60 md:h-[calc(100vh-2rem)] md:sticky md:top-4 shrink-0"
        >
            <nav className="h-full flex md:flex-col items-center md:items-stretch justify-center md:justify-start px-4 md:px-3 md:py-6 panel-glass">
                <div className="hidden md:flex items-center px-3 pb-8">
                    <Logo />
                </div>

                <ul className="flex md:flex-col md:flex-1 gap-1 px-3 md:px-0">{children}</ul>

                <ul>
                    <li
                        onClick={handleLogout}
                        className={`
        relative flex items-center py-2 px-3 my-1 border border-transparent
        font-medium rounded-xl cursor-pointer
        transition-colors gap-2
        text-ink-muted hover:bg-ink/10 hover:text-ink
    `}
                    >
                        <LogOut size={20} />
                        <span
                            className={`overflow-hidden transition-all hidden md:block`}
                        >
                            Sair
                        </span>
                    </li>
                </ul>

            </nav>
        </aside>
    );
}

export function SidebarItem({ icon, text, alert, onClick, to }) {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    // Ativo na própria rota e nas sub-rotas (ex.: /dashboard/gastos/nubank)
    const active = pathname === to || pathname.startsWith(`${to}/`);

    const handleClick = () => {
        if (onClick) onClick(); // chama o onClick que altera o active
        if (to) navigate(to); // navega para a rota
    };

    return (
        <li
            onClick={handleClick}
            aria-current={active ? "page" : undefined}
            className={`
        relative flex items-center py-2 px-3 my-1 border border-transparent
        font-medium rounded-xl cursor-pointer
        transition-colors gap-2
        ${active
                    ? "nav-active"
                    : "text-ink-muted hover:bg-ink/10 hover:text-ink"
                }
    `}
        >
            {icon}
            <span
                className={`overflow-hidden transition-all hidden md:block`}
            >
                {text}
            </span>
            {alert && (
                <div
                    className={`absolute right-2 w-2 h-2 rounded bg-accent`}
                />
            )}
        </li>
    )
}
