import { useSyncExternalStore } from "react";

const STORAGE_KEY = "vault-theme";
const listeners = new Set();

const getTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

function setTheme(theme) {
    const root = document.documentElement;

    root.classList.add("theme-switching");
    root.dataset.theme = theme;
    root.getBoundingClientRect();
    root.classList.remove("theme-switching");

    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
    }
    listeners.forEach((listener) => listener());
}

export function useTheme() {
    return { theme: useSyncExternalStore(subscribe, getTheme), setTheme };
}
