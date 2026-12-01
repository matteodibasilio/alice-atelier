// Insira aqui o número de WhatsApp no formato internacional: 55 + DDD + Número (apenas dígitos)
const NUMERO_WHATSAPP = "5562999999999";

document.addEventListener("DOMContentLoaded", () => {
  configurarLinksWhatsApp();
  configurarFiltrosCatalogo();
});

/**
 * Gera automaticamente os links wa.me com mensagem personalizada para cada peça
 */
function configurarLinksWhatsApp() {
  const botoesWhatsApp = document.querySelectorAll("[data-whatsapp-peca]");

  botoesWhatsApp.forEach((botao) => {
    const nomePeca = botao.getAttribute("data-whatsapp-peca");
    const mensagem = `Olá! Vi o site do Alice Atelier e gostaria de solicitar um orçamento para: ${nomePeca}.`;
    const url = `https://wa.me/${+556294863699}?text=${encodeURIComponent(mensagem)}`;

    botao.setAttribute("href", url);
    botao.setAttribute("target", "_blank");
    botao.setAttribute("rel", "noopener noreferrer");
  });
}

/**
 * Filtra os cards do catálogo por ambiente (Todas, Mesa Posta, Casa & Banho)
 */
function configurarFiltrosCatalogo() {
  const botoesFiltro = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-category]");

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((btn) => btn.classList.remove("active"));
      botao.classList.add("active");

      const categoriaSelecionada = botao.getAttribute("data-filter");

      cards.forEach((card) => {
        const categoriaCard = card.getAttribute("data-category");
        const deveMostrar =
          categoriaSelecionada === "todos" || categoriaCard === categoriaSelecionada;

        card.classList.toggle("hidden", !deveMostrar);
      });
    });
  });
}