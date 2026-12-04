# La pagina di un contatto

Premendo un nome vogliamo vedere tutti i suoi dati. Una sola pagina deve bastare per tutti i contatti, quindi l’indirizzo dirà quale mostrare.

## Un pezzo di indirizzo che cambia

```file src/App.jsx righe=13-18
```

I due punti in `/contatti/:id` significano «qui ci va un valore». L’indirizzo `/contatti/3` apre la pagina `Dettaglio` con `id` uguale a `3`.

```file src/pagine/Dettaglio/Dettaglio.jsx
```

`useParams` legge l’indirizzo. Attenzione: ciò che arriva da un indirizzo è sempre **testo**. Il nostro `id` è un numero e `3 === '3'` è falso, perciò lo convertiamo con `Number(id)`.

Se il contatto non esiste, la pagina mostra `NonTrovata`. Può succedere: qualcuno apre un vecchio collegamento o scrive un numero a caso.

## Mostra solo ciò che c’è

```jsx
{contatto.email && (
  <>
    <dt>Email</dt>
    <dd>…</dd>
  </>
)}
```

Se l’email è un testo vuoto, la riga intera non compare. Il frammento `<>…</>` serve perché le due voci `dt` e `dd` devono stare insieme.

## Il nome diventa un collegamento

```file src/componenti/SchedaContatto/SchedaContatto.jsx righe=7-33
```

Usiamo `Link` e non `<a>`. Un normale `<a>` farebbe ricaricare tutta l’app, e le stelle appena accese andrebbero perse.

C’è anche un piccolo trucco di CSS. Premi `stili.collegamento` e apri il file: la regola `.collegamento::after` allarga la zona cliccabile a tutta la scheda. La stella sta un livello sopra, quindi resta premibile.

:::esercizio Prova tu
Nella pagina del contatto aggiungi un collegamento «Torna all’elenco».
???
Importa `Link` da `react-router` e aggiungi, dopo il riquadro dei dati:

```jsx
<p>
  <Link to="/">Torna all’elenco</Link>
</p>
```
:::
