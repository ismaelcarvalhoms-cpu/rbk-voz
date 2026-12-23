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
<meta property="og:title" content="Teleprompt RBK"><meta property="og:description" content="Teleprompter de louvor que acompanha a voz. Desenvolvedor: iMoisés-Conecta"><meta property="og:image" content="https://ismaelcarvalhoms-cpu.github.io/rbk-voz/public/teleprompt/icon-512.png">
<meta name="theme-color" content="#08090c">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Teleprompt">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" href="./icon-192.png">
<link rel="apple-touch-icon" href="./apple-touch-icon.png">
<link rel="stylesheet" href="./estilo.css?v=9">
</head>
<body>
<div id="abre"><svg class="onda" viewBox="22 20 56 60" aria-hidden="true"><path d="M28 43V57M39 34V66M50 26V74M61 38V62M72 45V55"/></svg><b>Teleprompt RBK</b><p>Desenvolvedor</p><div><svg class="rosto" viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="boca"><path d="M0 0H100V100H0Z" fill="#fff"/><path d="M40.8 74.2C45 72.6 55 72.6 59.2 74.2C56.5 79.6 43.5 79.6 40.8 74.2Z" fill="#000"/></mask></defs><g stroke-width="3"><path d="M23.5 50L23.5 38C23.5 19 35.5 9 50 9C64.5 9 76.5 19 76.5 38L76.5 50M23.2 43.5C18.7 41.5 16 45 16.8 50.5C17.6 56 20.2 58.5 23.7 58.5M76.3 58.5C79.8 58.5 82.4 56 83.2 50.5C84 45 81.3 41.5 76.8 43.5M52.2 55.5L54 61.4C54.4 63.4 52.4 64.4 50 64C48.6 63.8 47.4 63.4 46.6 62.6M32 51C35 48.3 41 48.3 44 51M68 51C65 48.3 59 48.3 56 51"/><path stroke-width="1.8" d="M33.5 51.8C36 53.4 40 53.4 42.5 51.8M66.5 51.8C64 53.4 60 53.4 57.5 51.8"/></g><g class="f"><path d="M30.5 44.6L31.2 41.4C36.2 40 41.5 40.2 46.2 42L45.8 44.8C41 43.8 35.8 43.9 30.5 44.6ZM69.5 44.6L68.8 41.4C63.8 40 58.5 40.2 53.8 42L54.2 44.8C59 43.8 64.2 43.9 69.5 44.6Z"/><circle cx="38" cy="50.8" r="2.35"/><circle cx="62" cy="50.8" r="2.35"/><path mask="url(#boca)" d="M22.6 47L28 47C28 57 30.6 64 36.2 69C39.5 66.4 44.5 66.6 50 68.4C55.5 66.6 60.5 66.4 63.8 69C69.4 64 72 57 72 47L77.4 47C77.4 62 77.2 73 72.8 82C69 89.5 61.5 95.6 50 95.8C38.5 95.6 31 89.5 27.2 82C22.8 73 22.6 62 22.6 47Z"/></g></svg><span>iMoisés-Conecta</span></div></div>
<script>setTimeout(function(){document.getElementById("abre").remove()},1900)</script>
<header>
  <button id="songs" class="pill"><svg viewBox="0 0 24 24" aria-hidden="true" ><path d="M4 6h11M4 12h7M4 18h7"/><circle cx="16.500" cy="17" r="2.500"/><path d="M19 17V8l2.500 1.500"/></svg><span class="tt"><span id="ttl"></span><small id="sub"></small></span></button>
  <div class="seg"><button id="less" aria-label="Diminuir a letra"><small>A</small></button><button id="more" aria-label="Aumentar a letra"><b>A</b></button></div>
</header>
<main id="song"></main>
<p id="aviso" role="status" hidden></p>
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
  <button id="baixar" hidden>Baixar aplicativo</button>
  <details>
    <summary>Levar as músicas para outro aparelho</summary>
    <p>Copie aqui, abra o site no outro aparelho, cole no campo e toque em Restaurar. Restaurar soma, não apaga.</p>
    <button id="copiar">Copiar músicas</button>
    <label for="bk">Colar músicas copiadas</label><textarea id="bk" class="min" spellcheck="false"></textarea>
    <button id="restaurar">Restaurar</button>
    <p id="bkmsg" role="status"></p>
  </details>
  <button id="devb"><span><small>Desenvolvedor</small>iMoisés-Conecta</span></button>
</dialog>

<dialog id="dev" aria-labelledby="dvh">
  <h2 id="dvh">iMoisés-Conecta</h2>
  <p>Conheça as ferramentas que a iMoisés-Conecta oferece. Fale com o desenvolvedor e peça o seu projeto.</p>
  <a class="zap" target="_blank" rel="noopener" href="https://wa.me/5598988661680?text=Oi%2C%20vi%20o%20Teleprompt%20RBK%20e%20quero%20conhecer%20as%20ferramentas%20da%20iMois%C3%A9s-Conecta.">Falar no WhatsApp</a>
  <button id="devx">Fechar</button>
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
  <fieldset id="cores"><legend>Cor da música</legend></fieldset>
  <label for="txt">Letra</label><textarea id="txt" spellcheck="false"></textarea>
  <button id="dividir" type="button">Dividir vozes</button>
  <div class="end"><button id="cancel">Cancelar</button><button id="ok" class="ok">Salvar</button></div>
</dialog>
<dialog id="instala" aria-labelledby="ih">
  <img src="./icon-192.png" alt="" width="72" height="72">
  <h2 id="ih">Coloque no seu celular</h2>
  <p id="imsg"></p>
  <button id="ibaixar" class="ok">Baixar aplicativo</button>
  <ol id="passos"></ol>
  <button id="idepois">Agora não</button>
</dialog>
<dialog id="vozes" aria-labelledby="vh">
  <h2 id="vh">Dividir vozes</h2>
  <label for="parceiro">Nome da outra pessoa</label><input id="parceiro" autocomplete="off" placeholder="Outra pessoa">
  <div id="quem"><button data-v="e">Eu</button><button data-v="o">Outra</button><button data-v="t">Todos</button></div>
  <p>Escolha quem canta acima e toque nos versos.</p>
  <div id="versos"></div>
  <div class="end"><button id="soeu">Tudo eu</button><button id="vok" class="ok">Pronto</button></div>
</dialog>
<script src="./motor.js"></script>
<script src="./app.js?v=9"></script>
</body>
</html>
{:/nomarkdown}
