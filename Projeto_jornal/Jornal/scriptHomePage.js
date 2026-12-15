window.onload = function() {
  document.getElementById("btn-voltar").onclick = voltarCapa;

  ligarArtigo("card-esq-1", 1);
  ligarArtigo("card-esq-2", 2);
  ligarArtigo("card-principal", 0);
  ligarArtigo("sub-1", 3);
  ligarArtigo("sub-2", 1);
  ligarArtigo("minuto-1", 0);
  ligarArtigo("minuto-2", 4);
  ligarArtigo("minuto-3", 5);

  ligarArtigo("arq-0", 0);
  ligarArtigo("arq-1", 1);
  ligarArtigo("arq-2", 2);
  ligarArtigo("arq-3", 3);
  ligarArtigo("arq-4", 4);
  ligarArtigo("arq-5", 5);
};

function ligarArtigo(id, indice) {
  document.getElementById(id).onclick = function() {
    abrirArtigo(indice);
  };
}

function abrirArtigo(id) {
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
