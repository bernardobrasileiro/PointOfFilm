// Criar botão de voltar
const voltar = document.createElement("button");

voltar.textContent = "🠔";
voltar.title = "Voltar para o catálogo";
voltar.classList.add("btn-voltar");

// Adicionar ao início do conteúdo principal
const main = document.querySelector("main");
main.prepend(voltar);

// Evento de clique
voltar.addEventListener("click", function() {
    window.location.href = "catalogo.html";
});