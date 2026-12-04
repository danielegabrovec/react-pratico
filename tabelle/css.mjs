export const intro = 'Sotto ogni regola c’è l’effetto. Premi **Modifica** e cambia i valori.'

const tre = '<div class="box"><span>Uno</span><span>Due</span><span>Tre</span></div><style>.box{outline:1px dashed #8fa5b3}.box>span{padding:8px 14px;background:#2c6285;color:#fff;border-radius:6px}</style>'
const testo = '<p class="testo">La rubrica conserva i numeri di <a href="#x">Anna</a> e <strong>Marco</strong>.</p>'
const quadro = '<div class="quadro">Testo</div>'
const bottone = '<button class="bottone">Salva</button>'

export const tabelle = [
  ['Ricette pronte', [
    ['Centrare in mezzo', 'In orizzontale e in verticale.', `.box {
  display: grid;
  place-items: center;
  min-height: 120px;
}`, { html: '<div class="box"><strong>Al centro</strong></div><style>.box{outline:1px dashed #8fa5b3}</style>', cerca: 'centrato allineare' }],
    ['Colonna centrata', 'Larga al massimo 700 pixel, con un po’ di margine sul telefono.', `.pagina {
  width: min(700px, 100% - 32px);
  margin-inline: auto;
}`, { html: '<div class="pagina">Contenuto della pagina</div><style>.pagina{background:#2c628533;padding:10px}</style>', cerca: 'container larghezza massima' }],
    ['Griglia di schede', 'Quante ne stanno, senza scrivere regole per ogni schermo.', `.griglia {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(130px, 100%), 1fr));
  gap: 12px;
}`, { html: '<div class="griglia"><p>Anna</p><p>Marco</p><p>Sara</p><p>Luca</p><p>Zoe</p></div><style>.griglia p{margin:0;padding:18px;background:#2c628533;border-radius:8px}</style>', cerca: 'card responsive' }],
    ['Titolo a sinistra, pulsanti a destra', 'La testata di quasi ogni pagina.', `.testata {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}`, { html: '<div class="testata"><strong>Contatti</strong><span><button>Nuovo</button></span></div>', cerca: 'header barra' }],
    ['Menu laterale e contenuto', 'Il menu ha una larghezza fissa, il resto si adatta.', `.app {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: 16px;
}`, { html: '<div class="app"><nav>Menu</nav><main>Contenuto</main></div><style>.app>*{background:#2c628533;padding:14px}</style>', cerca: 'sidebar layout' }],
    ['Piè di pagina sempre in fondo', 'Anche quando il contenuto è corto.', `.pagina {
  display: flex;
  flex-direction: column;
  min-height: 160px; /* in una pagina vera: 100dvh */
}
.pagina footer {
  margin-top: auto;
}`, { html: '<div class="pagina"><main>Poco testo</main><footer>In fondo</footer></div><style>.pagina{outline:1px dashed #8fa5b3}</style>', cerca: 'footer basso' }],
    ['Testo su una riga con i puntini', 'Se non ci sta, si accorcia.', `.riga {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}`, { html: '<div class="riga">Un nome davvero molto lungo che non ci sta</div><style>.riga{width:200px}</style>', cerca: 'troncare ellipsis' }],
    ['Al massimo due righe', 'Poi i puntini.', `.sunto {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}`, { html: '<div class="sunto">Questa nota è lunga e occupa più di due righe, quindi il resto viene nascosto dopo i puntini.</div><style>.sunto{width:220px}</style>', cerca: 'line clamp troncare' }],
    ['Pulsante', 'Con passaggio del mouse, tastiera e spento.', `.bottone {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  color: white;
  background: #2c6285;
  font: inherit;
  cursor: pointer;
}
.bottone:hover { background: #1f4a66; }
.bottone:focus-visible { outline: 3px solid #e2a400; outline-offset: 2px; }
.bottone:disabled { opacity: 0.5; cursor: default; }`, { html: '<button class="bottone">Salva</button> <button class="bottone" disabled>Spento</button>', cerca: 'disabilitato colore passaggio mouse button' }],
    ['Immagine che riempie il riquadro', 'Senza deformarsi.', `img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 8px;
}`, { html: '<div style="width:200px"><img alt="" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect width=%22100%22 height=%22100%22 fill=%22teal%22/%3E%3Ccircle cx=%2250%22 cy=%2250%22 r=%2240%22 fill=%22gold%22/%3E%3C/svg%3E"></div>', cerca: 'cover foto' }],
    ['Iniziali in un cerchio', 'L’avatar della rubrica.', `.avatar {
  display: grid;
  place-items: center;
  width: 46px;
  aspect-ratio: 1;
  border-radius: 50%;
  color: white;
  background: #8d5a06;
}`, { html: '<span class="avatar">AB</span>', cerca: 'cerchio tondo' }],
    ['Nascosto ma letto ad alta voce', 'Testo solo per i lettori di schermo.', `.solo-voce {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}`, { html: '<button>✕ <span class="solo-voce">Chiudi</span></button>', cerca: 'accessibilità sr-only' }],
    ['Rotella di attesa', 'Mentre arrivano i dati.', `.attesa {
  width: 32px;
  aspect-ratio: 1;
  border: 4px solid #c7d5de;
  border-top-color: #2c6285;
  border-radius: 50%;
  animation: gira 0.8s linear infinite;
}
@keyframes gira { to { rotate: 1turn; } }`, { html: '<div class="attesa"></div>', cerca: 'spinner loading caricamento' }],
    ['Punto di partenza', 'Le regole da mettere in cima a ogni progetto.', `*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; line-height: 1.5; }
img, svg, video { display: block; max-width: 100%; }
button, input, select, textarea { font: inherit; }`, { fermo: true, cerca: 'reset base' }],
  ]],
  ['Selettori', [
    ['.classe', 'Il selettore di tutti i giorni.', `.nota { color: crimson; }`, { html: '<p>Normale</p><p class="nota">Con la classe</p>' }],
    ['.padre .figlio', 'Dentro, a qualsiasi profondità. Con `>` solo i figli diretti.', `.menu a { color: crimson; }`, { html: '<nav class="menu"><a href="#a">Nel menu</a></nav><a href="#b">Fuori</a>' }],
    ['& annidato', 'Le regole collegate stanno insieme.', `.menu {
  padding: 8px;

  & a { color: teal; }
  &:hover { background: #2c628533; }
}`, { html: '<nav class="menu"><a href="#a">Passa qui sopra</a></nav>', cerca: 'nesting' }],
    [':hover', 'Il mouse è sopra.', `.bottone:hover { background: gold; }`, { html: bottone }],
    [':focus-visible', 'L’elemento scelto con la tastiera. Non toglierlo mai.', `.bottone:focus-visible { outline: 3px solid crimson; }`, { html: bottone, cerca: 'tastiera fuoco' }],
    [':nth-child()', 'Uno sì e uno no. Utile nelle tabelle.', `li:nth-child(odd) { background: #2c628533; }`, { html: '<ul><li>Uno</li><li>Due</li><li>Tre</li><li>Quattro</li></ul>', cerca: 'righe alternate' }],
    [':first-child, :last-child', 'Il primo e l’ultimo.', `li:last-child { font-weight: bold; }`, { html: '<ul><li>Uno</li><li>Due</li><li>Tre</li></ul>' }],
    [':not()', 'Tutti tranne alcuni.', `li:not(:last-child) { border-bottom: 1px solid; }`, { html: '<ul><li>Uno</li><li>Due</li><li>Tre</li></ul>' }],
    [':has()', 'Il contenitore che ha dentro qualcosa.', `label:has(:checked) { background: gold; color: black; }`, { html: '<label><input type="checkbox" checked> Scelto</label> <label><input type="checkbox"> Non scelto</label>', cerca: 'padre genitore' }],
    ['::before e ::after', 'Aggiungono qualcosa senza toccare l’HTML.', `.obbligatorio::after { content: ' *'; color: crimson; }`, { html: '<label class="obbligatorio">Nome</label>' }],
    ['::placeholder', 'Il suggerimento dentro la casella.', `input::placeholder { color: crimson; }`, { html: '<input placeholder="Scrivi qui">' }],
    ['[attributo]', 'Sceglie in base a un attributo.', `[aria-current='page'] { font-weight: bold; text-decoration: none; }`, { html: '<a href="#a" aria-current="page">Aperta</a> <a href="#b">Altra</a>' }],
    [':where()', 'Regola che qualsiasi altra può superare.', `:where(.testo a) { color: teal; }`, { html: testo, cerca: 'specificità precedenza' }],
    ['@layer', 'Decide quali gruppi di regole vincono, senza `!important`.', `@layer base, componenti;

@layer componenti { .bottone { background: gold; } }
@layer base { button.bottone { background: gray; } }`, { html: bottone, cerca: 'precedenza livelli' }],
  ]],
  ['Testo', [
    ['font-family', 'Il carattere, con le alternative.', `.testo { font-family: Georgia, 'Times New Roman', serif; }`, { html: testo, cerca: 'carattere font' }],
    ['Carattere scaricato', 'Il file sta nel tuo progetto.', `@font-face {
  font-family: 'Literata';
  src: url('/caratteri/literata.woff2') format('woff2');
  font-display: swap;
}`, { fermo: true, cerca: 'font face google' }],
    ['font-size', 'In `rem`, così rispetta le scelte di chi legge.', `.testo { font-size: 1.4rem; }`, { html: testo, cerca: 'grandezza dimensione' }],
    ['Titolo che si adatta', 'Minimo, misura in base allo schermo, massimo.', `.testo { font-size: clamp(1.2rem, 0.8rem + 3vw, 2.4rem); }`, { html: testo, cerca: 'clamp responsive' }],
    ['font-weight', 'Da 100 a 900.', `.testo { font-weight: 700; }`, { html: testo, cerca: 'grassetto' }],
    ['line-height', 'Spazio tra le righe. Per leggere bene: 1.5.', `.testo { line-height: 2; width: 220px; }`, { html: testo, cerca: 'interlinea' }],
    ['text-align', 'Allineamento.', `.testo { text-align: center; }`, { html: testo }],
    ['text-decoration', 'Sottolineatura.', `.testo a { text-decoration: underline dotted 2px; text-underline-offset: 4px; }`, { html: testo }],
    ['text-wrap', '`balance` pareggia le righe dei titoli, `pretty` evita parole sole.', `.testo { width: 260px; text-wrap: balance; }`, { html: testo }],
    ['letter-spacing', 'Spazio tra le lettere.', `.testo { letter-spacing: 0.08em; }`, { html: testo }],
    ['overflow-wrap', 'Spezza le parole troppo lunghe, come gli indirizzi.', `.testo { width: 140px; overflow-wrap: anywhere; }`, { html: '<p class="testo">https://www.esempio.it/una-pagina-molto-lunga</p>', cerca: 'andare a capo' }],
    ['font-variant-numeric', 'Cifre tutte della stessa larghezza, per le colonne di numeri.', `.testo { font-variant-numeric: tabular-nums; }`, { html: '<p class="testo">111,00<br>888,00</p>' }],
  ]],
  ['Colori e sfondi', [
    ['color e background', 'Testo e sfondo.', `.quadro { color: white; background: #2c6285; }`, { html: quadro }],
    ['Variabili CSS', 'Un nome per ogni colore. Le cambi in un posto solo.', `:root { --blu: #2c6285; }

.quadro { border: 2px solid var(--blu); }`, { html: quadro, cerca: 'var custom properties' }],
    ['Tema chiaro e scuro', 'Il primo colore nel tema chiaro, il secondo in quello scuro.', `:root { color-scheme: light dark; }

.quadro { color: light-dark(black, white); background: light-dark(#eef3f6, #1f2c37); }`, { html: quadro, cerca: 'dark mode light-dark' }],
    ['color-mix()', 'Mescola due colori. Comodo per versioni più chiare.', `.quadro { background: color-mix(in oklab, #2c6285 25%, white); }`, { html: quadro, cerca: 'sfumare schiarire' }],
    ['Colore trasparente', 'L’ultimo numero è quanto copre.', `.quadro { background: rgb(44 98 133 / 30%); }`, { html: quadro, cerca: 'opacità alpha' }],
    ['linear-gradient()', 'Da un colore a un altro.', `.quadro { color: white; background: linear-gradient(120deg, #2c6285, #2f7358); }`, { html: quadro, cerca: 'sfumatura gradiente' }],
    ['Immagine di sfondo', 'Riempie tutto lo spazio.', `.copertina { background: url('/foto.jpg') center / cover no-repeat; }`, { fermo: true, cerca: 'background-image' }],
    ['opacity', 'Tutto l’elemento diventa trasparente.', `.quadro { opacity: 0.4; }`, { html: quadro }],
    ['accent-color', 'Il colore di caselle e cursori.', `input { accent-color: crimson; }`, { html: '<input type="checkbox" checked> <input type="range">' }],
  ]],
  ['Spazi, bordi e misure', [
    ['padding e margin', 'Spazio dentro e spazio fuori.', `.quadro { padding: 16px 24px; margin: 20px; background: gold; color: black; }`, { html: quadro, cerca: 'distanza spazio' }],
    ['margin-inline: auto', 'Centra un blocco che ha una larghezza.', `.quadro { width: 120px; margin-inline: auto; background: gold; color: black; }`, { html: quadro, cerca: 'centrare' }],
    ['border', 'Spessore, tipo e colore.', `.quadro { border: 2px dashed crimson; }`, { html: quadro, cerca: 'bordo' }],
    ['border-radius', 'Angoli arrotondati.', `.quadro { padding: 12px; border-radius: 14px; background: gold; color: black; }`, { html: quadro, cerca: 'immagine rotonda cerchio tondo' }],
    ['box-shadow', 'Ombra: destra, giù, sfumatura, colore.', `.quadro { padding: 14px; margin: 10px; box-shadow: 0 8px 24px rgb(0 0 0 / 25%); }`, { html: quadro, cerca: 'ombra' }],
    ['outline', 'Contorno che non occupa spazio.', `.quadro { outline: 3px solid crimson; outline-offset: 4px; margin: 10px; }`, { html: quadro }],
    ['width e max-width', 'Larghezza voluta e limite.', `.quadro { width: 80%; max-width: 300px; background: gold; color: black; }`, { html: quadro, cerca: 'larghezza' }],
    ['min(), max(), calc()', 'Misure calcolate.', `.quadro { width: min(300px, 100% - 40px); background: gold; color: black; }`, { html: quadro }],
    ['aspect-ratio', 'Proporzione tra larghezza e altezza.', `.quadro { width: 160px; aspect-ratio: 16 / 9; background: gold; color: black; }`, { html: quadro, cerca: 'proporzioni' }],
    ['overflow', 'Che cosa fare se il contenuto non ci sta.', `.quadro { height: 60px; overflow: auto; border: 1px solid; }`, { html: '<div class="quadro">Uno<br>Due<br>Tre<br>Quattro<br>Cinque</div>', cerca: 'scorrere tabella barra scorrere scroll' }],
    ['box-sizing', 'Bordi e spazi compresi nella larghezza.', `.quadro { box-sizing: border-box; width: 200px; padding: 20px; background: gold; color: black; }`, { html: quadro }],
  ]],
  ['Affiancare con flex', [
    ['display: flex', 'Mette gli elementi in riga.', `.box { display: flex; gap: 10px; }`, { html: tre, cerca: 'flexbox riga' }],
    ['justify-content', 'Come si distribuiscono lungo la riga.', `.box { display: flex; justify-content: space-between; }`, { html: tre, cerca: 'allineare orizzontale' }],
    ['align-items', 'Come si allineano in altezza.', `.box { display: flex; align-items: center; height: 100px; gap: 10px; }`, { html: tre, cerca: 'allineare verticale' }],
    ['flex: 1', 'Occupa lo spazio che avanza.', `.box { display: flex; gap: 10px; }
.box > :nth-child(2) { flex: 1; }`, { html: tre, cerca: 'riempire spazio' }],
    ['flex-wrap', 'Se non ci stanno, vanno a capo.', `.box { display: flex; flex-wrap: wrap; gap: 10px; width: 170px; }`, { html: tre, cerca: 'a capo' }],
    ['flex-direction', 'In colonna.', `.box { display: flex; flex-direction: column; gap: 6px; }`, { html: tre, cerca: 'verticale' }],
    ['margin-left: auto', 'Spinge un elemento in fondo alla riga.', `.box { display: flex; gap: 10px; }
.box > :last-child { margin-left: auto; }`, { html: tre, cerca: 'destra' }],
  ]],
  ['Disporre con la griglia', [
    ['grid-template-columns', 'Colonne con le loro larghezze. `fr` è una parte dello spazio libero.', `.box { display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 10px; }`, { html: tre, cerca: 'due tre colonne affiancate grid colonne' }],
    ['repeat()', 'Colonne tutte uguali.', `.box { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }`, { html: tre }],
    ['grid-column', 'Un elemento su più colonne.', `.box { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.box > :first-child { grid-column: span 2; }`, { html: tre, cerca: 'span unire' }],
    ['grid-template-areas', 'Disegna la pagina con le parole.', `.app {
  display: grid;
  grid-template: 'testa testa' 'menu corpo' / 90px 1fr;
  gap: 8px;
}
.app header { grid-area: testa; }
.app nav { grid-area: menu; }
.app main { grid-area: corpo; }`, { html: '<div class="app"><header>Testata</header><nav>Menu</nav><main>Corpo</main></div><style>.app>*{background:#2c628533;padding:12px}</style>', cerca: 'layout aree' }],
    ['minmax(0, 1fr)', 'Impedisce a un contenuto largo di allargare la colonna.', `.box { display: grid; grid-template-columns: 80px minmax(0, 1fr); gap: 10px; }`, { html: tre, cerca: 'overflow esce' }],
    ['Elementi uno sopra l’altro', 'Tutti nella stessa cella.', `.pila { display: grid; }
.pila > * { grid-area: 1 / 1; }`, { html: '<div class="pila"><div style="background:gold;height:70px"></div><strong style="place-self:center;color:#222">Sopra</strong></div>', cerca: 'sovrapporre' }],
  ]],
  ['Posizione', [
    ['position: absolute', 'Nell’angolo del contenitore, che deve avere `position: relative`.', `.scheda { position: relative; height: 80px; background: #2c628533; }
.scheda .segno { position: absolute; top: 8px; right: 8px; }`, { html: '<div class="scheda"><span class="segno">★</span></div>', cerca: 'angolo sopra' }],
    ['position: sticky', 'Resta in vista mentre scorri.', `.elenco h4 { position: sticky; top: 0; margin: 0; background: gold; color: black; }`, { html: '<div class="elenco" style="height:110px;overflow:auto"><h4>A</h4><p>Anna</p><p>Ada</p><h4>B</h4><p>Bruno</p><p>Bea</p></div>', cerca: 'fisso attaccato' }],
    ['position: fixed', 'Fermo sullo schermo.', `.avviso { position: fixed; right: 12px; bottom: 12px; padding: 10px; background: gold; color: black; }`, { html: '<p>Pagina</p><div class="avviso">Salvato</div>', alto: 120, cerca: 'pulsante barra in basso' }],
    ['inset: 0', 'Copre tutto il contenitore.', `.scheda { position: relative; height: 80px; }
.velo { position: absolute; inset: 0; background: rgb(0 0 0 / 40%); }`, { html: '<div class="scheda">Sotto<div class="velo"></div></div>' }],
    ['z-index', 'Chi sta sopra. Con `isolation: isolate` vale solo lì dentro.', `.a { position: relative; z-index: 2; background: gold; color: black; }
.b { margin-top: -14px; background: teal; color: white; }`, { html: '<div class="a">Sopra</div><div class="b">Sotto<br>.</div>' }],
  ]],
  ['Schermi diversi', [
    ['@media', 'Regole solo per finestre strette.', `.box { display: flex; gap: 10px; }

@media (max-width: 700px) {
  .box { flex-direction: column; }
}`, { html: tre, cerca: 'responsive telefono mobile' }],
    ['@container', 'Guarda la larghezza del contenitore, non della finestra.', `.zona { container-type: inline-size; width: 240px; }

@container (max-width: 300px) {
  .quadro { background: gold; color: black; }
}`, { html: '<div class="zona"><div class="quadro">Contenitore stretto</div></div>', cerca: 'responsive componente' }],
    ['Meno movimento', 'Per chi ha chiesto al computer di ridurre le animazioni.', `@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; }
}`, { fermo: true, cerca: 'accessibilità animazioni' }],
    ['Solo con il mouse', 'Sul telefono `:hover` resterebbe acceso.', `@media (hover: hover) {
  .bottone:hover { background: gold; }
}`, { html: bottone, cerca: 'touch' }],
    ['Stampa', 'Nasconde ciò che sulla carta non serve.', `@media print {
  nav, button { display: none; }
}`, { fermo: true }],
    ['100dvh', 'Altezza dello schermo, anche quando la barra del telefono cambia.', `.app { min-height: 100dvh; }`, { fermo: true, cerca: 'altezza vh tutto schermo' }],
    ['@supports', 'Regole solo per i browser che le conoscono.', `@supports (anchor-name: --a) {
  .quadro { background: gold; color: black; }
}`, { html: quadro }],
  ]],
  ['Movimento', [
    ['transition', 'Passa da uno stato all’altro con calma.', `.bottone { transition: background 0.2s, translate 0.2s; }
.bottone:hover { background: gold; translate: 0 -3px; }`, { html: bottone, cerca: 'animazione' }],
    ['transform', 'Sposta, ruota, ingrandisce senza muovere il resto.', `.quadro { width: 80px; margin: 14px; rotate: -6deg; scale: 1.2; background: gold; color: black; }`, { html: quadro, cerca: 'ruotare ingrandire scale rotate' }],
    ['@keyframes', 'Un’animazione a passi.', `.quadro { width: 90px; animation: entra 1s infinite alternate; }

@keyframes entra {
  from { opacity: 0; translate: 0 12px; }
  to { opacity: 1; translate: 0; }
}`, { html: quadro, cerca: 'animation' }],
    ['@starting-style', 'Anima un elemento appena compare.', `[popover] {
  opacity: 1;
  transition: opacity 0.4s;

  @starting-style { opacity: 0; }
}`, { html: '<button popovertarget="p">Apri</button><div id="p" popover>Eccomi</div>', alto: 120, cerca: 'comparsa' }],
    ['scroll-behavior', 'Lo scorrimento verso un punto della pagina è graduale.', `html { scroll-behavior: smooth; }`, { fermo: true, cerca: 'scorrere' }],
    ['scroll-snap', 'Si ferma su un elemento alla volta, come una galleria.', `.fila { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }
.fila > * { flex: 0 0 80%; scroll-snap-align: center; }`, { html: '<div class="fila"><p>Uno</p><p>Due</p><p>Tre</p></div><style>.fila p{margin:4px;padding:24px;background:#2c628533}</style>', cerca: 'carosello galleria' }],
  ]],
  ['CSS nei progetti React', [
    ['CSS Module', 'Il file finisce con `.module.css`. Nel JSX: `className={stili.scheda}`.', `/* SchedaContatto.module.css */
.scheda { padding: 16px; }
.nome { font-weight: 700; }`, { fermo: true, vedi: 'c04' }],
    ['composes', 'Una classe che parte da un’altra.', `.base { padding: 10px; border-radius: 8px; }
.pericolo { composes: base; background: crimson; }`, { fermo: true, cerca: 'ereditare' }],
    [':global', 'In un modulo, una classe che deve tenere il suo nome.', `.editor :global(.pulsante-esterno) { color: crimson; }`, { fermo: true }],
    ['Valore dal componente', 'Nel JSX: `style={{ \'--percento\': \'40%\' }}`.', `.barra { width: var(--percento, 0%); height: 12px; background: teal; }`, { html: '<div class="barra" style="--percento:40%"></div>', cerca: 'variabile dinamico' }],
  ]],
]
