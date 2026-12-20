// Formatação compartilhada (moeda, textos e datas em pt-BR)

export const formatBRL = (value) =>
    Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// "Dez", "Jan"...
export const monthShort = (date) =>
    capitalize(date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""));

// "Dez 26"
export const monthShortYear = (date) =>
    capitalize(date.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" }).replace(".", ""));

// "Dezembro de 2026"
export const monthLong = (date) =>
    capitalize(date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }));

// "17/12"
export const dayMonth = (date) =>
    date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
