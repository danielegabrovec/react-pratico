# Collega l’app al server

Una richiesta al server richiede tempo: qualche millesimo di secondo sul tuo computer, molto di più su una rete lenta. L’app non deve bloccarsi ad aspettare. È il momento della [programmazione asincrona](#js-asincrona): se `await` ti è nuovo, premilo nel codice.

## Le richieste in un file solo

```file src/dati/api.js
```

`fetch` invia la richiesta e `await` aspetta la risposta. Il controllo `if (!risposta.ok)` è indispensabile: se il server risponde «non trovato» o «errore», per `fetch` è comunque una risposta riuscita. Tocca a noi trasformarla in un errore.

## Il provider aspetta

```file src/dati/ContattiProvider.jsx
```

All’avvio `useEffect` chiede i contatti. L’elenco finale è vuoto, `[]`, perché l’effetto non usa valori che cambiano: parte solo all’inizio. Durante lo sviluppo vedrai due richieste, ed è normale: lo spiega [effetti](#c29). La funzione dentro è `async` e viene chiamata subito dopo: `useEffect` non accetta direttamente una funzione `async`.

Ogni modifica segue lo stesso ordine: **prima il server, poi lo schermo**. Se il server dice di no, la pagina non mostra un dato che non esiste. La funzione `prova` raccoglie la parte ripetuta: [prova, e se fallisce](#js-errori) conserva il messaggio.

## Mostra che cosa sta succedendo

```file src/componenti/Cornice/Cornice.jsx righe=15-29
```

I casi sono tre: sto caricando, qualcosa è andato storto, ecco i dati. Un’app che dimentica i primi due sembra rotta appena la rete rallenta. Se cerchi sul server mentre scrivi, leggi anche [richieste che si superano](#c31).

Anche il modulo aspetta. Mentre salva, il pulsante è spento e dice «Salvo…», così non si può premere due volte:

```file src/componenti/ModuloContatto/ModuloContatto.jsx righe=17-27
```

:::nota Nel libro il server è finto
L’app qui accanto risponde dopo un terzo di secondo, per farti vedere l’attesa. Sul tuo computer avvia anche `npm run server`.
:::

:::esercizio Prova tu
Ferma il server con <kbd>Ctrl</kbd> + <kbd>C</kbd> e prova ad accendere una stella. Che cosa vedi? Perché la stella non cambia?
???
Compare l’avviso «Il server ha risposto 502. Riprova.», perché Vite non riesce a raggiungere il server. La stella resta com’era perché lo schermo si aggiorna solo dopo la risposta.
:::
