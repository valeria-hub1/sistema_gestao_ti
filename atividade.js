document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formAtividade");
    const botao = document.getElementById("btnAdicionar");
    const areaResultado = document.getElementById("areaResultado");

    if (!botao || !areaResultado) {
        console.error("Elementos da calculadora não encontrados no DOM.");
        return;
    }

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
        });
    }

    botao.addEventListener("click", function () {
        const input1 = document.getElementById("numero1");
        const input2 = document.getElementById("numero2");

        if (!input1 || !input2) return;

        if (input1.value.trim() === "" || input2.value.trim() === "") {
            areaResultado.textContent = "Informe os dois valores.";
            areaResultado.classList.remove("destaque-atividade");
            return;
        }

        const resultado = Number(input1.value) + Number(input2.value);

        const novoElemento = document.createElement("p");
        novoElemento.textContent = "Resultado da soma: " + resultado;

        areaResultado.replaceChildren(novoElemento);
        areaResultado.classList.remove("destaque-atividade");
    });
});