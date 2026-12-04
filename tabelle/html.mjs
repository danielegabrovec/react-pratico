export const intro = 'Sotto ogni esempio c’è il risultato. In un file `.jsx` ricorda di scrivere `className` e `htmlFor`, e di chiudere tutti i tag.'

export const tabelle = [
  ['La pagina', [
    ['Pagina vuota', 'Da qui parte ogni sito. In un progetto Vite è `index.html`.', `<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Rubrica</title>
    <link rel="icon" href="/favicon.svg">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`, { fermo: true, cerca: 'struttura base template' }],
    ['Parti della pagina', 'Aiutano i lettori di schermo e i motori di ricerca.', `<header>Nome del sito</header>
<nav><a href="#uno">Menu</a></nav>
<main>
  <article>Un contenuto completo</article>
  <aside>Informazioni in più</aside>
</main>
<footer>Contatti</footer>`, { cerca: 'header main footer semantica' }],
    ['section', 'Una parte con il suo titolo.', `<section aria-labelledby="t1">
  <h2 id="t1">Ultimi contatti</h2>
  <p>Anna, Marco</p>
</section>`],
    ['div e span', 'Contenitori senza significato: `div` va a capo, `span` no.', `<div>Un blocco</div>
<p>Una <span style="color: crimson">parola</span> in mezzo</p>`],
    ['Descrizione per Google', 'Compare nei risultati di ricerca.', `<meta name="description" content="La rubrica che trovi sempre.">`, { fermo: true, cerca: 'seo meta' }],
    ['Anteprima sui social', 'Titolo, testo e immagine quando qualcuno condivide il link.', `<meta property="og:title" content="Rubrica">
<meta property="og:description" content="I tuoi contatti, ovunque.">
<meta property="og:image" content="https://esempio.it/anteprima.png">`, { fermo: true, cerca: 'open graph condividere' }],
  ]],
  ['Testo', [
    ['Titoli', 'Da `h1` a `h6`, in ordine. Uno solo `h1` per pagina.', `<h1>Rubrica</h1>
<h2>Amici</h2>
<h3>Anna Bianchi</h3>`],
    ['Paragrafo e a capo', '`br` va a capo, `hr` separa due argomenti.', `<p>Via Roma 1<br>34121 Trieste</p>
<hr>
<p>Altro argomento</p>`],
    ['Importanza ed enfasi', '`strong` è importante, `em` cambia il tono.', `<p><strong>Attenzione:</strong> il numero è <em>nuovo</em>.</p>`, { cerca: 'grassetto corsivo' }],
    ['Evidenziato e piccolo', 'Una parola cercata, una nota a margine.', `<p>Risultati per <mark>anna</mark> <small>(3 trovati)</small></p>`],
    ['Codice e tasti', 'Codice su una riga, blocco di codice, tasto da premere.', `<p>Scrivi <code>npm run dev</code> e premi <kbd>Invio</kbd>.</p>
<pre><code>const n = 1
const m = 2</code></pre>`],
    ['Citazione', 'Con la fonte.', `<blockquote>
  <p>Chi ben comincia è a metà dell’opera.</p>
  <footer>Proverbio</footer>
</blockquote>`],
    ['Data leggibile da un programma', 'L’attributo `datetime` è sempre anno-mese-giorno.', `<p>Compleanno: <time datetime="2027-05-12">12 maggio</time></p>`, { cerca: 'time' }],
    ['Sigla', 'Il significato compare passandoci sopra.', `<p>Scrivi il <abbr title="Codice di avviamento postale">CAP</abbr>.</p>`],
    ['Caratteri speciali', 'Per scrivere segni che l’HTML usa già.', `<p>&lt;p&gt; &amp; &copy; &euro; una&nbsp;parola</p>`, { cerca: 'entità minore maggiore' }],
  ]],
  ['Elenchi', [
    ['Elenco con i punti', 'L’ordine non conta.', `<ul>
  <li>Pane</li>
  <li>Latte</li>
</ul>`],
    ['Elenco numerato', 'L’ordine conta. `start` sceglie il primo numero.', `<ol start="3">
  <li>Terzo</li>
  <li>Quarto</li>
</ol>`],
    ['Elenco di dati', 'Nome e valore, come in una scheda.', `<dl>
  <dt>Telefono</dt>
  <dd>333 000 0101</dd>
  <dt>Gruppo</dt>
  <dd>Amici</dd>
</dl>`, { cerca: 'dl dt dd definizione' }],
    ['Apri e chiudi', 'Funziona senza JavaScript. Lo stesso `name` ne tiene aperto uno solo.', `<details name="domande" open>
  <summary>Come aggiungo un contatto?</summary>
  <p>Premi Nuovo.</p>
</details>
<details name="domande">
  <summary>Come lo elimino?</summary>
  <p>Apri la scheda e premi Elimina.</p>
</details>`, { cerca: 'accordion faq details mostrare nascondere' }],
  ]],
  ['Collegamenti e immagini', [
    ['Collegamento', 'A un’altra pagina, o a un punto di questa.', `<a href="/contatti.html">Contatti</a>
<a href="#fondo">Vai in fondo</a>`, { cerca: 'link' }],
    ['Aprire in una scheda nuova', '', `<a href="https://react.dev" target="_blank" rel="noreferrer">React</a>`],
    ['Telefono ed email', 'Sul telefono parte la chiamata.', `<a href="tel:+393330000101">Chiama</a>
<a href="mailto:anna@example.com?subject=Ciao">Scrivi</a>`],
    ['Far scaricare un file', 'Con il nome che scegli tu.', `<a href="/dati.csv" download="contatti.csv">Scarica</a>`, { cerca: 'download' }],
    ['Immagine', '`alt` la descrive a chi non la vede. Larghezza e altezza evitano salti nella pagina.', `<img src="foto.jpg" alt="Anna sorride" width="160" height="90">`, { fermo: true, cerca: 'img foto' }],
    ['Immagine caricata dopo', 'Solo quando sta per comparire. Non usarlo per la prima della pagina.', `<img src="foto.jpg" alt="" width="160" height="90" loading="lazy">`, { fermo: true, cerca: 'lazy prestazioni' }],
    ['Immagine per ogni schermo', 'Il browser sceglie la misura adatta.', `<img
  src="foto-800.jpg"
  srcset="foto-400.jpg 400w, foto-800.jpg 800w, foto-1600.jpg 1600w"
  sizes="(max-width: 700px) 100vw, 400px"
  alt="Il porto di Trieste">`, { fermo: true, cerca: 'responsive srcset' }],
    ['Didascalia', 'Lega il testo all’immagine.', `<figure>
  <svg width="80" height="50"><rect width="80" height="50" fill="teal"/></svg>
  <figcaption>Il mare</figcaption>
</figure>`],
    ['Disegno SVG', 'Nitido a ogni misura. `currentColor` prende il colore del testo.', `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
  <circle cx="11" cy="11" r="7"/>
  <path d="m16 16 5 5"/>
</svg>`, { cerca: 'icona' }],
    ['Video', 'Con i comandi. `poster` è l’immagine iniziale.', `<video src="giro.mp4" poster="giro.jpg" controls width="320"></video>`, { fermo: true }],
    ['Pagina dentro la pagina', 'Per esempio una mappa.', `<iframe src="https://www.openstreetmap.org/export/embed.html" title="Mappa" width="320" height="200" loading="lazy"></iframe>`, { fermo: true, cerca: 'iframe mappa incorporare' }],
  ]],
  ['Tabelle', [
    ['Tabella', 'Con intestazioni e titolo.', `<table border="1" cellpadding="6">
  <caption>Chiamate di maggio</caption>
  <thead>
    <tr><th scope="col">Nome</th><th scope="col">Minuti</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Anna</th><td>19</td></tr>
    <tr><th scope="row">Marco</th><td>4</td></tr>
  </tbody>
</table>`],
    ['Unire le celle', '`colspan` in orizzontale, `rowspan` in verticale.', `<table border="1" cellpadding="6">
  <tr><td rowspan="2">Anna</td><td>Casa</td></tr>
  <tr><td>Ufficio</td></tr>
  <tr><td colspan="2">Totale: 2 numeri</td></tr>
</table>`],
  ]],
  ['Moduli', [
    ['Casella con etichetta', 'Premendo la scritta il cursore va nella casella.', `<label for="nome">Nome</label>
<input id="nome" name="nome" autocomplete="name" required>`],
    ['Tipi di casella', 'Sul telefono cambia anche la tastiera.', `<p><label>Email <input type="email" name="email"></label></p>
<p><label>Telefono <input type="tel" name="tel"></label></p>
<p><label>Data <input type="date" name="data"></label></p>
<p><label>Quanti <input type="number" name="n" min="1" max="9" value="1"></label></p>
<p><label>Password <input type="password" name="pw"></label></p>`, { cerca: 'email tel date number password' }],
    ['Altre caselle', 'Ora, colore, cursore, ricerca.', `<p><label>Ora <input type="time" value="10:30"></label></p>
<p><label>Colore <input type="color" value="#2c6285"></label></p>
<p><label>Volume <input type="range" min="0" max="10"></label></p>
<p><label>Cerca <input type="search"></label></p>`, { cerca: 'time color range search' }],
    ['Casella da spuntare', 'Sì oppure no.', `<label><input type="checkbox" name="avvisi" checked> Voglio gli avvisi</label>`, { cerca: 'checkbox' }],
    ['Una scelta sola', 'Lo stesso `name` le tiene insieme. `fieldset` dà il titolo.', `<fieldset>
  <legend>Tema</legend>
  <label><input type="radio" name="tema" value="chiaro" checked> Chiaro</label>
  <label><input type="radio" name="tema" value="scuro"> Scuro</label>
</fieldset>`, { cerca: 'radio' }],
    ['Menu a tendina', 'Anche con le voci divise in gruppi.', `<label>Gruppo
  <select name="gruppo">
    <option value="">Scegli…</option>
    <optgroup label="Privati">
      <option>Famiglia</option>
      <option selected>Amici</option>
    </optgroup>
    <option>Lavoro</option>
  </select>
</label>`, { cerca: 'select' }],
    ['Testo lungo', 'Più righe.', `<label>Note<br>
  <textarea name="note" rows="3" cols="30" maxlength="200"></textarea>
</label>`, { cerca: 'textarea' }],
    ['Suggerimenti mentre scrivi', 'L’utente può anche scrivere altro.', `<label>Città <input list="citta"></label>
<datalist id="citta">
  <option>Trieste</option>
  <option>Torino</option>
</datalist>`, { cerca: 'datalist autocompletamento' }],
    ['Regole senza JavaScript', 'Il browser le controlla all’invio.', `<form>
  <label>CAP <input name="cap" required pattern="[0-9]{5}" title="Cinque cifre" inputmode="numeric"></label>
  <button>Invia</button>
</form>`, { cerca: 'validazione pattern required' }],
    ['Pulsanti', 'In un modulo scrivi `type="button"` se non deve inviare.', `<button type="submit">Salva</button>
<button type="button">Annulla</button>
<button type="button" disabled>Spento</button>`, { cerca: 'disabilitato spento' }],
    ['Scegliere un file', 'Solo immagini, anche più di una.', `<input type="file" name="foto" accept="image/*" multiple>`, { cerca: 'upload caricare' }],
    ['Compilazione automatica', 'Il browser propone i dati giusti.', `<input name="nome" autocomplete="name" placeholder="Nome">
<input name="via" autocomplete="street-address" placeholder="Via">
<input name="cap" autocomplete="postal-code" placeholder="CAP">`, { cerca: 'autocomplete' }],
    ['Avanzamento', 'Un lavoro in corso, una misura.', `<p><progress value="7" max="10">70%</progress></p>
<p><meter value="0.8" low="0.3" high="0.9">80%</meter></p>`, { cerca: 'progress meter barra' }],
  ]],
  ['Finestre e menu', [
    ['Finestra di conferma', 'Blocca il resto della pagina. Si chiude con Esc.', `<button onclick="this.nextElementSibling.showModal()">Elimina…</button>
<dialog>
  <p>Eliminare il contatto?</p>
  <form method="dialog">
    <button value="no">Annulla</button>
    <button value="si">Elimina</button>
  </form>
</dialog>`, { alto: 200, cerca: 'dialog modale popup' }],
    ['Menu a comparsa', 'Senza JavaScript: si chiude premendo fuori.', `<button popovertarget="menu">Altro</button>
<div id="menu" popover>
  <a href="#a">Modifica</a> <a href="#b">Elimina</a>
</div>`, { alto: 140, cerca: 'popover tooltip dropdown' }],
    ['Nascosto', 'Non si vede e non si legge.', `<p hidden>Invisibile</p>
<p>Visibile</p>`],
  ]],
  ['Accessibilità', [
    ['Pulsante con la sola icona', 'Serve un nome per chi non vede il disegno.', `<button aria-label="Elimina contatto">
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg>
</button>`, { cerca: 'aria-label icona', vedi: 'c39' }],
    ['Errore legato alla casella', 'Il lettore di schermo legge anche il messaggio.', `<label for="e">Email</label>
<input id="e" aria-invalid="true" aria-describedby="e-errore" value="anna">
<p id="e-errore">Manca la chiocciola.</p>`, { cerca: 'aria-describedby aria-invalid' }],
    ['Avviso letto subito', '`status` aspetta il momento giusto, `alert` interrompe.', `<p role="status">Contatto salvato.</p>
<p role="alert">Il server non risponde.</p>`, { cerca: 'aria-live' }],
    ['Pagina aperta nel menu', '', `<nav aria-label="Principale">
  <a href="#a" aria-current="page">Contatti</a>
  <a href="#b">Preferiti</a>
</nav>`, { cerca: 'aria-current' }],
    ['Pulsante acceso o spento', 'Per esempio la stella dei preferiti.', `<button aria-pressed="true">★ Preferito</button>`, { cerca: 'aria-pressed toggle' }],
    ['Salta al contenuto', 'Il primo collegamento della pagina, per chi usa la tastiera.', `<a href="#contenuto">Salta al contenuto</a>
<main id="contenuto" tabindex="-1">Contenuto</main>`, { cerca: 'skip link' }],
  ]],
]
