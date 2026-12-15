/* ==========================================================
   1. DADOS
   Notícia central: cada {a|b|c|d} é uma palavra que vai mudar.
   - a = versão original (a verdadeira)
   O primeiro bloco é o título.
   ========================================================== */
var noticia = {
    tema: "Incêndio",
    opcoes: ["Incêndio", "Festival", "Inundação", "Assalto"],
    blocos: [
        "{Incêndio|Festival|Inundação|Assalto} no mercado municipal deixa Vila Nova em alerta",
        "Na noite de sábado, o {incêndio|festival|temporal|assalto} começou perto das 21h00, junto à entrada principal do mercado, e rapidamente reuniu {dezenas|centenas|milhares|poucas} de pessoas.",
        "Segundo os comerciantes, as {chamas|bandas|águas|sirenes} chegaram à zona das bancas, obrigando ao encerramento imediato de várias lojas.",
        "Os {bombeiros|músicos|moradores|polícias} chegaram em menos de dez minutos e trabalharam durante toda a madrugada.",
        "O presidente da câmara garantiu que o mercado reabre na próxima semana e agradeceu a todos os envolvidos."
    ]
};

/* Mini notícias laterais (conteúdo de exemplo, podem trocar à vontade).
   Cada posição do array aparece numa ronda: [0] no início, [1] no 1.º clique, etc.
   cor: cor1, cor2, cor3 ou cor4 (definidas no CSS) */
var lateraisEsq = [
    { tag: "Desporto",  emoji: "⚽", cor: "cor1", titulo: "Equipa local vence e sobe à liderança", texto: "Golo no último minuto deixou o pavilhão em delírio." },
    { tag: "Ciência",   emoji: "🚀", cor: "cor2", titulo: "Estudantes lançam foguetão artesanal", texto: "O projeto chegou aos 300 metros de altitude." },
    { tag: "Comida",    emoji: "🍕", cor: "cor3", titulo: "Nova pizzaria já tem filas à porta", texto: "Massa de 48 horas é o segredo da casa." },
    { tag: "Tecnologia", emoji: "🤖", cor: "cor4", titulo: "Robô atende clientes num café do centro", texto: "Já serve cafés, mas ainda se engana nos pedidos." }
];
var lateraisDir = [
    { tag: "Música",    emoji: "🎸", cor: "cor2", titulo: "Banda da cidade esgota concerto em minutos", texto: "Bilhetes voaram em menos de dez minutos." },
    { tag: "Ambiente",  emoji: "🌳", cor: "cor3", titulo: "Mil árvores plantadas num só fim de semana", texto: "Voluntários de todas as idades juntaram-se ao projeto." },
    { tag: "Cinema",    emoji: "🎬", cor: "cor4", titulo: "Curta-metragem local vence prémio nacional", texto: "Filmada em apenas três dias com orçamento mínimo." },
    { tag: "Viagens",   emoji: "✈️", cor: "cor1", titulo: "Voos baratos para o verão já à venda", texto: "Há destinos a partir de 19 euros." }
];

/* ==========================================================
   2. ESTADO DO JOGO
   ========================================================== */
var reveladosAte = 0;   // quantos blocos já apareceram
var blocosEl = [];      // elementos HTML de cada bloco

var el = {
    titulo: document.getElementById("titulo"),
    paragrafos: document.getElementById("paragrafos"),
    latEsq: document.getElementById("lat-esq"),
    latDir: document.getElementById("lat-dir"),
    btnContinuar: document.getElementById("btn-continuar"),
    quiz: document.getElementById("quiz"),
    opcoes: document.getElementById("opcoes"),
    resultado: document.getElementById("resultado"),
    resultadoTitulo: document.getElementById("resultado-titulo"),
    resultadoTexto: document.getElementById("resultado-texto"),
    btnReiniciar: document.getElementById("btn-reiniciar")
};

/* ==========================================================
   3. FUNÇÕES
   ========================================================== */

// Transforma "{a|b|c}" em <span> com as variantes guardadas
function construirBloco(texto, tag) {
    var bloco = document.createElement(tag);
    bloco.className = "bloco-novo";
    bloco.innerHTML = texto.replace(/\{([^}]+)\}/g, function (_, variantes) {
        var lista = variantes.split("|");
        return '<span class="muda" data-variantes="' + variantes + '">' + lista[0] + "</span>";
    });
    return bloco;
}

// Cria um cartão de mini notícia
function construirCartao(dados) {
    var cartao = document.createElement("div");
    cartao.className = "cartao";
    cartao.innerHTML =
        '<div class="cartao-img ' + dados.cor + '">' +
        '<span class="cartao-tag">' + dados.tag + "</span>" +
        "<span>" + dados.emoji + "</span>" +
        "</div>" +
        '<div class="cartao-corpo">' +
        '<h3 class="cartao-titulo">' + dados.titulo + "</h3>" +
        '<p class="cartao-texto">' + dados.texto + "</p>" +
        "</div>";
    return cartao;
}

// Junta um cartão em cada lado (por baixo dos que já existem)
function adicionarLaterais(indice) {
    if (lateraisEsq[indice]) el.latEsq.appendChild(construirCartao(lateraisEsq[indice]));
    if (lateraisDir[indice]) el.latDir.appendChild(construirCartao(lateraisDir[indice]));
}

// Mostra o próximo bloco e muda as palavras dos blocos anteriores
function revelarProximo() {
    var indice = reveladosAte;
    var bloco = construirBloco(noticia.blocos[indice], indice === 0 ? "h1" : "p");

    if (indice === 0) {
        bloco.id = "titulo";
        el.titulo.replaceWith(bloco);
        el.titulo = bloco;
    } else {
        el.paragrafos.appendChild(bloco);
    }
    blocosEl[indice] = bloco;
    reveladosAte++;

    // Cada bloco que aparece faz mudar as palavras dos blocos anteriores
    for (var i = 0; i < indice; i++) {
        var nPassos = indice - i; // quantos blocos novos apareceram depois deste
        mudarPalavras(blocosEl[i], nPassos);
    }

    if (reveladosAte === noticia.blocos.length) {
        // Último bloco: aparece o questionário e já não entram mais notícias laterais
        el.btnContinuar.hidden = true;
        mostrarQuiz();
    } else {
        adicionarLaterais(indice);
    }
}

// Faz as palavras de um bloco avançarem para a variante certa
function mudarPalavras(bloco, passo) {
    bloco.querySelectorAll(".muda").forEach(function (span) {
        var variantes = span.dataset.variantes.split("|");
        var novo = variantes[Math.min(passo, variantes.length - 1)];
        if (span.textContent === novo) return;

        span.classList.add("a-mudar");           // fade out
        setTimeout(function () {
            span.textContent = novo;
            span.classList.remove("a-mudar");      // fade in
        }, 350);
    });
}

function mostrarQuiz() {
    el.opcoes.innerHTML = "";
    var embaralhadas = noticia.opcoes.slice().sort(function () {
        return Math.random() - 0.5;
    });
    embaralhadas.forEach(function (texto) {
        var b = document.createElement("button");
        b.className = "opcao";
        b.textContent = texto;
        b.addEventListener("click", function () {
            responder(texto);
        });
        el.opcoes.appendChild(b);
    });
    el.quiz.hidden = false;
    el.quiz.scrollIntoView({ behavior: "smooth", block: "center" });
}

function responder(escolha) {
    var acertou = escolha === noticia.tema;

    el.opcoes.querySelectorAll(".opcao").forEach(function (b) {
        b.disabled = true;
        if (b.textContent === noticia.tema) b.classList.add("certa");
        else if (b.textContent === escolha) b.classList.add("errada");
    });

    var original = noticia.blocos[0].replace(/\{([^}|]+)[^}]*\}/g, "$1");
    el.resultadoTitulo.textContent = acertou ? "Boa atenção!" : "Escapou-te.";
    el.resultadoTexto.innerHTML =
        'O título original era: <span class="original">“' + original + "”</span>";
    el.resultado.hidden = false;
}

function reiniciar() {
    reveladosAte = 0;
    blocosEl = [];
    el.paragrafos.innerHTML = "";
    el.latEsq.innerHTML = "";
    el.latDir.innerHTML = "";
    var h1 = document.createElement("h1");
    h1.id = "titulo";
    el.titulo.replaceWith(h1);
    el.titulo = h1;
    el.quiz.hidden = true;
    el.resultado.hidden = true;
    el.btnContinuar.hidden = false;
    revelarProximo();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================
   4. ARRANQUE
   ========================================================== */
el.btnContinuar.addEventListener("click", revelarProximo);
el.btnReiniciar.addEventListener("click", reiniciar);
revelarProximo(); // mostra o título e o 1.º par de mini notícias