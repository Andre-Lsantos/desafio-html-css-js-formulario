const inputs = document.querySelectorAll(".input-text, .mensagem");
const obrigatorios = document.querySelectorAll(".obrigatorio");

function validarCampo(input, span) {
    if (input.value.trim() !== "") {
        span.style.display = "none";        // esconde
        input.classList.add("campo-ok");    // borda verde
    } else {
        span.style.display = "inline";      // mostra
        input.classList.remove("campo-ok"); // remove borda verde
    }
}

inputs.forEach((input, index) => {
    const span = obrigatorios[index];

    // Começa escondido
    span.style.display = "none";

    // Quando clicar no input 
    input.addEventListener("focus", () => {
        if (input.value.trim() === "") {
            span.style.display = "inline";
        }
    });

    // Quando digitar
    input.addEventListener("input", () => {
        validarCampo(input, span);
    });

    // Quando sair do input 
    input.addEventListener("blur", () => {
        validarCampo(input, span);
    });
});



// nao conseguir arrumar o subtitulo do texto e paragrafo, se puder deixar descrição do codigo para eu estudar mais agradeço. sou muito ruim em css, estou reaprendendo agora novamente. e eu nao conseguir deixar o span de acordo com a foto, logo em baixo, deixei ele no topo do imput.