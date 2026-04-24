const titulo = document.getElementById('titulo-principal');
const botoesCurtir = document.querySelectorAll('.btn-curtir');

document.addEventListener("DOMContentLoaded", function() {
    titulo.innerText = "Minha viagem a Belo Horizonte!";
});

botoesCurtir.forEach(function(botao) {

    let contagemLocal = 0;

    botao.addEventListener('click', function() {
        contagemLocal++;

        const spanContagem = this.querySelector('.contagem');
        spanContagem.innerText = contagemLocal;
    });

});