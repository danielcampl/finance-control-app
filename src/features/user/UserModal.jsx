import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { UserRound, X } from "lucide-react";

import { useAuth } from "features/auth/useAuth";
import { getUserProfile } from "features/auth/authService";
import ThemeToggle from "features/theme/ThemeToggle";

const formatLastLogin = (timestamp) =>
    timestamp
        ? new Date(timestamp.seconds * 1000).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
        : "—";

// Perfil do usuário e preferências do site
export default function UserModal({ open, onClose }) {
    const { user, loading: authLoading } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Busca o perfil sempre que o modal abre
    useEffect(() => {
        if (!open || authLoading) return;
        if (!user) {
            setProfile(null);
            setLoading(false);
            return;
        }

        getUserProfile(user.uid)
            .then(setProfile)
            .catch((error) => console.error("Erro ao buscar dados do usuário:", error))
            .finally(() => setLoading(false));
    }, [open, user, authLoading]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    if (!open) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div role="dialog" aria-modal="true" aria-labelledby="user-modal-title"
                className="panel-glass relative w-full max-w-md max-h-full overflow-y-auto p-6 flex flex-col gap-6 text-ink">
                <div className="flex items-center justify-between">
                    <h2 id="user-modal-title" className="text-lg font-semibold">Usuário</h2>
                    <button type="button" onClick={onClose} aria-label="Fechar" className="btn-glass p-1.5">
                        <X size={18} />
                    </button>
                </div>

                {loading ? (
                    <p className="text-sm text-ink-muted">Carregando...</p>
                ) : !profile ? (
                    <p className="text-sm text-ink-muted">Nenhum dado encontrado.</p>
                ) : (
                    <>
                        {/* Foto, nome e email */}
                        <div className="flex items-center gap-4">
                            {profile.photo ? (
                                <img
                                    src={profile.photo}
                                    alt=""
                                    referrerPolicy="no-referrer"
                                    className="w-16 h-16 shrink-0 rounded-full object-cover ring-2 ring-accent/60 ring-offset-2 ring-offset-canvas"
                                />
                            ) : (
                                <div className="w-16 h-16 shrink-0 rounded-full bg-accent/20 flex items-center justify-center">
                                    <UserRound size={28} className="text-accent" />
                                </div>
                            )}
                            <div className="min-w-0">
                                <p className="text-xl font-bold truncate">{profile.name}</p>
                                <p className="text-sm text-ink-muted truncate">{profile.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-4 border-t border-line text-sm">
                            <span className="text-ink-muted">Último login</span>
                            <span className="font-medium">{formatLastLogin(profile.lastLogin)}</span>
                        </div>
                    </>
                )}

                {/* Preferências */}
                <div className="flex flex-col gap-3 pt-4 border-t border-line">
                    <h3 className="text-sm text-ink-muted">Aparência</h3>
                    <ThemeToggle />
                </div>
            </div>
        </div>,
        document.body
    );
}
