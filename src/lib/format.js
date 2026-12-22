export const formatBRL = (value) =>
    Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export const monthShort = (date) =>
    capitalize(date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""));

export const monthShortYear = (date) =>
    capitalize(date.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" }).replace(".", ""));

export const monthLong = (date) =>
    capitalize(date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }));

export const dayMonth = (date) =>
    date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
