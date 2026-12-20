import { Moon, Sun } from "lucide-react";
import { useTheme } from "features/theme/useTheme";

const OPTIONS = [
    { id: "dark", label: "Escuro", Icon: Moon },
    { id: "light", label: "Claro", Icon: Sun },
];

// Escolha entre tema escuro e claro
export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    return (
        <div role="group" aria-label="Tema do site" className="grid grid-cols-2 gap-3">
            {OPTIONS.map(({ id, label, Icon }) => (
                <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    aria-pressed={theme === id}
                    className={`h-11 flex items-center justify-center gap-2 text-sm font-medium rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${theme === id
                        ? "nav-active"
                        : "border border-line text-ink-muted transition-colors hover:bg-ink/10 hover:text-ink"
                        }`}
                >
                    <Icon size={18} />
                    {label}
                </button>
            ))}
        </div>
    );
}
