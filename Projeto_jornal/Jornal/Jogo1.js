var perguntas = [
    "1. Quantas notícias consomes por dia?",
    "2. Costumas ler o texto todo ou só o título?",
    "3. Quando recebes um alerta urgente, abres logo?",
    "4. Verificas a fonte antes de acreditar numa notícia?",
    "5. Sentes dificuldade em focar-te numa leitura longa?",
    "6. Duas fontes dizem o oposto. O que fazes?",
    "7. Quantas vezes te distraem pop-ups ou notificações?",
    "8. Partilhas notícias sem ter a certeza de que são reais?",
    "9. No fim do dia, lembras-te bem do que leste?",
    "10. Sentes-te cansado com tanta informação?"
];

var opcoes = [
    ["Poucas", "Algumas", "Demasiadas"],
    ["Leio tudo", "Leio na diagonal", "Só o título"],
    ["Quase nunca", "Às vezes", "Sempre"],
    ["Sempre", "Às vezes", "Nunca"],
    ["Raramente", "Às vezes", "Sempre"],
    ["Procuro provas", "Fico na dúvida", "Ignoro"],
    ["Raramente", "Às vezes", "Muitas vezes"],
    ["Nunca", "Às vezes", "Frequentemente"],
    ["Sim, quase tudo", "Mais ou menos", "Quase nada"],
    ["Não", "Um pouco", "Muito"]
];

var indice = 0;

function mostrarPergunta() {
    var progresso = document.getElementById("progresso-quest");
    var titulo = document.getElementById("texto-pergunta");
    var zonaOpcoes = document.getElementById("opcoes-pergunta");
    var resultado = document.getElementById("resultado-quest");

    if (indice >= perguntas.length) {
        progresso.style.display = "none";
        titulo.style.display = "none";
        zonaOpcoes.style.display = "none";
        resultado.style.display = "block";

        resultado.innerHTML =
            "<p><strong>Questionário concluído.</strong></p>" +
            "<p>Com tanta informação a chegar a todo o instante, nem sempre é fácil manter o foco no que realmente importa.</p>" +
            "<button type=\"button\" id=\"btn-recomecar\" class=\"btn-recomecar\">Recomeçar</button>";

        document.getElementById("btn-recomecar").onclick = recomecar;
        return;
    }

    progresso.style.display = "block";
    titulo.style.display = "block";
    zonaOpcoes.style.display = "block";
    resultado.style.display = "none";

    progresso.innerHTML = "Pergunta " + (indice + 1) + " de " + perguntas.length;
    titulo.innerHTML = perguntas[indice];

    var html = "";
    for (var i = 0; i < opcoes[indice].length; i++) {
        html += "<button type=\"button\" id=\"op-" + i + "\">" + opcoes[indice][i] + "</button>";
    }
    zonaOpcoes.innerHTML = html;

    for (var j = 0; j < opcoes[indice].length; j++) {
        (function(k) {
            document.getElementById("op-" + k).onclick = function() {
                indice++;
                mostrarPergunta();
            };
        })(j);
    }
}

function recomecar() {
    indice = 0;
    mostrarPergunta();
}

window.onload = function() {
    if (document.getElementById("texto-pergunta")) {
        mostrarPergunta();
    }
};
document.getElementById("opcoes-pergunta").onclick = function() {
    window.style.backgroundColor="blue"
}