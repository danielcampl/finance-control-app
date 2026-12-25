const LOGO_IDS = ["pix", "amazon"]; // Apenas essas comuns nao existem imagem na API

export const bankLogo = (id) => (LOGO_IDS.includes(id) ? `/images/banks/${id}.svg` : null);

const BANK_COLORS = {
    nubank: "#820AD1",
    itau: "#EC7000",
    bradesco: "#CC092F",
    bancodobrasil: "#FCFC30",
    caixa: "#005CA9",
    santander: "#EC0000",
    inter: "#FF7A00",
    picpay: "#21C25E",
    mercadopago: "#00B1EA",
    amazon: "#CC092F",
    pix: "#4DB6AC",
};

export const bankColor = (id) => BANK_COLORS[id] ?? null;

export const bankIdFromName = (name) =>
    name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
