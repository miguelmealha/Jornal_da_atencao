var totalArtigos = 6;
var secaoAtual = "Todas";
var mostrados = 0;

window.onload = function() {
  ligarEventos();
  marcarLinkAtivo("nav-capa");
  carregarMais(6);
};

function marcarLinkAtivo(idAtivo) {
  document.getElementById("nav-capa").className = "";
  document.getElementById("nav-epistemologia").className = "";
  document.getElementById("nav-sociedade").className = "";
  document.getElementById("nav-tecnologia").className = "";
  document.getElementById("nav-opiniao").className = "";
  document.getElementById(idAtivo).className = "link-ativo";
}

function ligarArtigo(id, indice) {
  document.getElementById(id).onclick = function() {
    abrirArtigo(indice);
  };
}

function ligarFiltro(idLink, secao) {
  document.getElementById(idLink).onclick = function() {
    marcarLinkAtivo(idLink);
    filtrar(secao);
    return false;
  };
}

function ligarEventos() {
  document.getElementById("titulo-jornal").onclick = function() {
    marcarLinkAtivo("nav-capa");
    filtrar("Todas");
  };
  document.getElementById("btn-voltar").onclick = voltarCapa;

  ligarFiltro("nav-capa", "Todas");
  ligarFiltro("nav-epistemologia", "Epistemologia");
  ligarFiltro("nav-sociedade", "Sociedade");
  ligarFiltro("nav-tecnologia", "Tecnologia");
  ligarFiltro("nav-opiniao", "Opinião");

  ligarArtigo("card-esq-1", 1);
  ligarArtigo("card-esq-2", 2);
  ligarArtigo("card-principal", 0);
  ligarArtigo("sub-1", 3);
  ligarArtigo("sub-2", 1);
  ligarArtigo("minuto-1", 0);
  ligarArtigo("minuto-2", 4);
  ligarArtigo("minuto-3", 5);
}

function filtrar(secao) {
  secaoAtual = secao;
  mostrados = 0;
  document.getElementById("grelha-infinita").innerHTML = "";
  document.getElementById("titulo-feed").innerHTML =
      secao === "Todas" ? "Arquivo Contínuo" : "Secção: " + secao;
  voltarCapa();
  carregarMais(6);
}

function carregarMais(qtd) {
  var lista = document.getElementById("grelha-infinita");
  var add = 0;
  var tent = 0;

  while (add < qtd && tent < totalArtigos * 4) {
    var idx = (mostrados + tent) % totalArtigos;
    var cat = document.getElementById("art-cat-" + idx).innerHTML;

    if (secaoAtual === "Todas" || cat === secaoAtual) {
      var cartao = document.createElement("div");
      cartao.className = "cartao";
      cartao.setAttribute("data-id", idx);
      cartao.onclick = function() {
        abrirArtigo(parseInt(this.getAttribute("data-id"), 10));
      };
      cartao.innerHTML =
          "<span class='categoria'>" + cat + "</span>" +
          "<h4>" + document.getElementById("art-tit-" + idx).innerHTML + "</h4>" +
          "<p>" + document.getElementById("art-sub-" + idx).innerHTML + "</p>";
      lista.appendChild(cartao);
      add = add + 1;
    }
    tent = tent + 1;
  }

  mostrados = mostrados + add;
  document.getElementById("contador-artigos").innerHTML = mostrados + " despachos";
}

function abrirArtigo(indice) {
  var id = indice % totalArtigos;
  document.getElementById("leitor-categoria").innerHTML = document.getElementById("art-cat-" + id).innerHTML;
  document.getElementById("leitor-titulo").innerHTML = document.getElementById("art-tit-" + id).innerHTML;
  document.getElementById("leitor-subtitulo").innerHTML = document.getElementById("art-sub-" + id).innerHTML;
  document.getElementById("leitor-autor").innerHTML = document.getElementById("art-aut-" + id).innerHTML;
  document.getElementById("leitor-corpo").innerHTML = document.getElementById("art-txt-" + id).innerHTML;

  document.getElementById("vista-capa").style.display = "none";
  document.getElementById("vista-artigo").style.display = "block";
  window.scrollTo(0, 0);
}

function voltarCapa() {
  document.getElementById("vista-artigo").style.display = "none";
  document.getElementById("vista-capa").style.display = "block";
}

window.onscroll = function() {
  var pos = window.scrollY || window.pageYOffset || 0;
  var alt = window.innerHeight || 800;
  var total = document.body.scrollHeight || 1000;
  if (pos + alt >= total - 180) {
    carregarMais(3);
  }
};