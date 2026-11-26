const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const backTop = document.querySelector(".back-top");

// Abre e fecha o menu em telas pequenas.
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

// Fecha o menu depois que um link é selecionado.
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  });
});

// Exibe o botão de voltar ao topo depois de rolar a página.
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 450);
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Atualiza o ano automaticamente.
document.getElementById("year").textContent = new Date().getFullYear();
