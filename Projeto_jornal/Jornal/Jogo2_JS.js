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

var palavras = document.querySelectorAll(".muda");
var variantesTitulo = palavras[0].querySelectorAll(".v");

desporto.hidden = true;
musica.hidden = true;

botao.onclick = function () {

    if (atual == blocos.length) {
        quiz.hidden = false;
        botao.hidden = true;
        return;
    }

    switch (atual) {
        case 0:
            desporto.hidden = false;
            musica.hidden = false;
            break;
        case 1:
            ambiente.hidden = false;
            ciencia.hidden = false;
            variantesTitulo[0].hidden = true;    // esconde "Incêndio"
            variantesTitulo[1].hidden = false;   // mostra "Festival"
            break;
        case 2:
            viagem.hidden = false;
            comida.hidden = false;
            variantesTitulo[1].hidden = true;
            variantesTitulo[2].hidden = false;   // "Inundação"
            break;
        case 3:
            cinema.hidden = false;
            tecnologia.hidden = false;
            variantesTitulo[2].hidden = true;
            variantesTitulo[3].hidden = false;   // "Assalto"
            break;
    }

    blocos[atual].hidden = false;
    atual = atual + 1;

    if (atual == blocos.length) {
        botao.textContent = "Responder!";
    }
};