import { useSyncExternalStore } from "react";

// Tema do site ("dark" ou "light"), salvo neste navegador.
// O atributo data-theme do <html> escolhe as cores em styles/global.css.
// public/index.html aplica o tema salvo antes da página aparecer.
const STORAGE_KEY = "vault-theme";
const listeners = new Set();

const getTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

function setTheme(theme) {
    const root = document.documentElement;

    // Sem transições durante a troca, para fundo e texto mudarem juntos
    root.classList.add("theme-switching");
    root.dataset.theme = theme;
    root.getBoundingClientRect(); // força o navegador a aplicar as cores já
    root.classList.remove("theme-switching");

    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Sem acesso ao armazenamento: o tema vale só até recarregar a página
    }
    listeners.forEach((listener) => listener());
}

export function useTheme() {
    return { theme: useSyncExternalStore(subscribe, getTheme), setTheme };
}
