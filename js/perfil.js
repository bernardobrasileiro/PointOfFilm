// Seleção dos filtros
const filtroGenero = document.querySelector('select[name="genero"]');
const filtroFilme = document.querySelector('select[name="filme"]');
const filtroDiretor = document.querySelector('select[name="diretor"]');

// Seleção dos filmes avaliados
const filmes = document.querySelectorAll(".filme");

// Função para aplicar os filtros
function aplicarFiltros() {

    // Obtém os valores selecionados
    const generoSelecionado = filtroGenero.value;
    const filmeSelecionado = filtroFilme.value;
    const diretorSelecionado = filtroDiretor.value;

    // Percorre todos os filmes
    filmes.forEach(function(filme) {

        // Verifica se o filme corresponde aos filtros
        const correspondeGenero =
            !generoSelecionado || filme.dataset.genero === generoSelecionado;

        const correspondeFilme =
            !filmeSelecionado || filme.dataset.filme === filmeSelecionado;

        const correspondeDiretor =
            !diretorSelecionado || filme.dataset.diretor === diretorSelecionado;

        // Exibe somente os filmes que atendem aos filtros
        if (correspondeGenero && correspondeFilme && correspondeDiretor) {
            filme.style.display = "";
        } else {
            filme.style.display = "none";
        }
    });
}

// Adiciona eventos aos filtros
filtroGenero.addEventListener("change", aplicarFiltros);
filtroFilme.addEventListener("change", aplicarFiltros);
filtroDiretor.addEventListener("change", aplicarFiltros);