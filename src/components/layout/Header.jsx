import { useAuth } from "features/auth/useAuth";
import UserModal from "features/user/UserModal";
import { useState } from "react";
import { UserRound } from "lucide-react";

export default function Header() {
    // Usuário logado (null enquanto carrega ou se ninguém estiver logado)
    const { user } = useAuth();
    const [userOpen, setUserOpen] = useState(false);

    return (
        <header className="panel-glass w-full flex items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
            <div className="flex flex-col gap-1 min-w-0">
                <h1 className="text-xl sm:text-2xl md:text-3xl tracking-tight leading-tight">
                    <span className="font-bold text-ink">Dashboard Vault</span>{" "}
                    <span className="font-medium text-ink-muted">Finance</span>
                </h1>
                {user?.displayName && (
                    <span className="text-sm text-ink-subtle truncate">{user.displayName}</span>
                )}
            </div>

            <UserModal open={userOpen} onClose={() => setUserOpen(false)} />
           
            {user?.photoURL && (
                <button
                    type="button"
                    onClick={() => setUserOpen(true)}
                    aria-label="Abrir perfil do usuário"
                    className="shrink-0 rounded-full transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                    <img
                        src={user.photoURL ?? UserRound}
                        alt={`Foto de ${user.displayName ?? "usuário"}`}
                        title={user.displayName ?? undefined}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 shrink-0 rounded-full object-cover ring-2 ring-accent/60 ring-offset-2 ring-offset-canvas"
                    />
                </button>
            )}
        </header>
    );
}
