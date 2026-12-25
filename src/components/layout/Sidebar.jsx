import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";
import { logout } from "features/auth/authService";

import Logo from "components/ui/Logo";

export default function Sidebar({ children }) {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    // logout na conta google
    const handleLogout = async () => {
        try {
            await logout();
            navigate("/", { replace: true });
        } catch (error) {
            console.error("Erro ao sair:", error);
        }
    };

    return (
        <aside className="w-full md:w-60 md:h-[calc(100vh-2rem)] sticky top-4 z-40 shrink-0">

            {/* Menu mobile */}
            {menuOpen && (
                <div className="fixed inset-0 bg-black/40 md:hidden" onClick={() => setMenuOpen(false)} aria-hidden="true" />
            )}

            <nav className="panel-glass md:h-full flex flex-col px-4 py-3 md:px-3 md:py-6">
                <div className="flex items-center justify-between md:px-3 md:pb-8">
                    <Logo />
                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-expanded={menuOpen}
                        aria-controls="main-menu"
                        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                        className="btn-glass p-2.5 md:hidden"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <div
                    id="main-menu"
                    onClick={() => setMenuOpen(false)}
                    className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-1 pt-3 md:pt-0 max-h-[calc(100vh-7rem)] md:max-h-none overflow-y-auto md:overflow-visible`}
                >
                    <ul className="flex flex-col md:flex-1 md:gap-1">{children}</ul>

                    <ul className="border-t border-line py-4">
                        <li
                            onClick={handleLogout}
                            className="relative flex items-center py-2 px-3 my-1 border border-transparent font-medium rounded-xl cursor-pointer transition-colors gap-2 text-ink-muted hover:bg-ink/10 hover:text-ink"
                        >
                            <LogOut size={20} />
                            <span>Sair</span>
                        </li>
                    </ul>
                </div>
            </nav>
        </aside>
    );
}

export function SidebarItem({ icon, text, alert, badge, onClick, to }) {
    const navigate = useNavigate();
    const { pathname } = useLocation();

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
            <span>{text}</span>
            {badge > 0 && (
                <span className="ml-auto min-w-5 h-5 px-1.5 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center">
                    {badge > 9 ? "9+" : badge}
                </span>
            )}
            {alert && (
                <div
                    className={`absolute right-2 w-2 h-2 rounded bg-accent`}
                />
            )}
        </li>
    )
}
