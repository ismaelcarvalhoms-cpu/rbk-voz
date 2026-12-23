---
layout: null
title: Teleprompt RBK
---
{::nomarkdown}
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Teleprompt RBK</title>
<meta name="description" content="Teleprompter de louvor que acompanha a voz de quem canta.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#08090c">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Teleprompt">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" href="./icon-192.png">
<link rel="apple-touch-icon" href="./apple-touch-icon.png">
<link rel="stylesheet" href="./estilo.css">
</head>
<body>
<header>
  <button id="songs" class="pill"><svg viewBox="0 0 24 24" aria-hidden="true" ><path d="M4 6h11M4 12h7M4 18h7"/><circle cx="16.500" cy="17" r="2.500"/><path d="M19 17V8l2.500 1.500"/></svg><span class="tt"><span id="ttl"></span><small id="sub"></small></span></button>
  <div class="seg"><button id="less" aria-label="Diminuir a letra"><small>A</small></button><button id="more" aria-label="Aumentar a letra"><b>A</b></button></div>
</header>
<main id="song"></main>
<footer>
  <p id="msg" role="status"></p>
  <a id="safari" hidden>Abrir no Safari</a>
  <div class="dock">
    <button id="rec" class="b x"><svg viewBox="0 0 24 24" aria-hidden="true" ><circle cx="12" cy="12" r="8.500"/><circle class="f" cx="12" cy="12" r="4"/></svg><span>Gravar</span></button>
    <button id="prev" class="b"><svg viewBox="0 0 24 24" aria-hidden="true" ><path d="M6 15l6-6 6 6"/></svg><span>Voltar</span></button>
    <button id="mic" class="b"><svg viewBox="0 0 24 24" aria-hidden="true" class="m"><rect class="f" x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" class="q"><rect class="f" x="7" y="7" width="10" height="10" rx="2"/></svg><span>Cantar</span></button>
    <button id="next" class="b"><svg viewBox="0 0 24 24" aria-hidden="true" ><path d="M6 9l6 6 6-6"/></svg><span>Avançar</span></button>
    <button id="play" class="b x"><svg viewBox="0 0 24 24" aria-hidden="true" ><circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/></svg><span>Tempo</span></button>
  </div>
</footer>

<dialog id="lista" aria-labelledby="lh">
  <h2 id="lh">Músicas</h2>
  <div id="itens"></div>
  <div class="end"><button id="buscar" class="ok">Buscar letra</button><button id="nova">Colar letra</button><button id="fechar">Fechar</button></div>
  <details>
    <summary>Levar as músicas para outro aparelho</summary>
    <p>Copie aqui, abra o site no outro aparelho, cole no campo e toque em Restaurar. Restaurar soma, não apaga.</p>
    <button id="copiar">Copiar músicas</button>
    <label for="bk">Colar músicas copiadas</label><textarea id="bk" class="min" spellcheck="false"></textarea>
    <button id="restaurar">Restaurar</button>
    <p id="bkmsg" role="status"></p>
  </details>
</dialog>

<dialog id="busca" aria-labelledby="bh">
  <h2 id="bh">Buscar letra</h2>
  <form id="bform"><label for="q">Música e cantor</label><div class="qr"><input id="q" type="search" enterkeyhint="search" autocomplete="off"><button class="ok">Buscar</button></div></form>
  <p id="bmsg" role="status"></p>
  <div id="res"></div>
  <div class="end"><button id="bfechar">Fechar</button></div>
</dialog>

<dialog id="editor" aria-labelledby="eh">
  <h2 id="eh">Letra</h2>
  <p>Um verso por linha. Linha em branco separa as partes. Sem linhas em branco, os trechos repetidos são separados sozinhos.</p>
  <label for="name">Nome da música</label><input id="name" autocomplete="off">
  <div class="duo">
    <div><label for="artist">Cantor</label><input id="artist" autocomplete="off"></div>
    <div><label for="composer">Compositor</label><input id="composer" autocomplete="off"></div>
    <div><label for="version">Versão ou álbum</label><input id="version" autocomplete="off"></div>
    <div><label for="tone">Tom</label><input id="tone" autocomplete="off" autocapitalize="characters"></div>
  </div>
  <p id="emsg" role="status"></p>
  <a id="cifra" target="_blank" rel="noopener">Ver tom e compositor no Cifra Club</a>
  <label for="txt">Letra</label><textarea id="txt" spellcheck="false"></textarea>
  <div class="end"><button id="cancel">Cancelar</button><button id="ok" class="ok">Salvar</button></div>
</dialog>
<script src="./motor.js"></script>
<script src="./app.js"></script>
</body>
</html>
{:/nomarkdown}
