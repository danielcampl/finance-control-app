const LOGO_IDS = ["pix", "amazon"]; // Apenas essas comuns nao existem imagem na API

export const bankLogo = (id) => (LOGO_IDS.includes(id) ? `/images/banks/${id}.svg` : null);

export const bankIdFromName = (name) =>
    name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
