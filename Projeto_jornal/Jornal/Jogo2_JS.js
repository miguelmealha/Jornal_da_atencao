var botao = document.getElementById("btn-continuar");
var blocos = document.querySelectorAll(".bloco");
var quiz = document.getElementById("quiz");
var desporto = document.getElementById("beira");
var musica = document.getElementById("celta");
var ambiente = document.getElementById("ambiente");
var viagem = document.getElementById("viagem");
var cinema = document.getElementById("cinema");
var ciencia = document.getElementById("ciencia");
var comida = document.getElementById("comida");
var tecnologia = document.getElementById("tecnologia");
var atual = 0;

// todas as palavras que mudam (título + parágrafos)
var palavras = document.querySelectorAll(".muda");

desporto.hidden = true;
musica.hidden = true;


// Mostra a variante n de uma palavra e esconde as outras
function mudar(palavra, n) {
    var v = palavra.querySelectorAll(".v");
    if (n > v.length - 1) {
        n = v.length - 1;                 // não passa da última variante
    }
    for (var i = 0; i < v.length; i++) {
        v[i].hidden = true;
    }
    v[n].hidden = false;
}

// Atualiza TODAS as palavras de uma vez
// (quantos blocos apareceram depois da palavra = quantas vezes ela já mudou)
function atualizarPalavras() {
    for (var i = 0; i < palavras.length; i++) {
        var n = atual - Number(palavras[i].dataset.bloco);
        if (n < 0) {
            n = 0;
        }
        mudar(palavras[i], n);
    }
}


botao.onclick = function () {

    // Já mostrámos todos os parágrafos: este clique mostra o quiz
    if (atual == blocos.length) {
        quiz.hidden = false;
        botao.hidden = true;
        return;
    }

    // Cartões laterais (um de cada lado por clique)
    switch (atual) {
        case 0:
            desporto.hidden = false;
            musica.hidden = false;
            break;
        case 1:
            ambiente.hidden = false;
            ciencia.hidden = false;
            break;
        case 2:
            viagem.hidden = false;
            comida.hidden = false;
            break;
        case 3:
            cinema.hidden = false;
            tecnologia.hidden = false;
            break;
    }

    blocos[atual].hidden = false;
    atual = atual + 1;

    atualizarPalavras();          // muda as palavras dos blocos anteriores

    if (atual == blocos.length) {
        botao.textContent = "Responder!";
    }
};