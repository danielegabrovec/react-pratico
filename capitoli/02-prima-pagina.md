# Pulisci e scrivi la prima pagina

La pagina di esempio serviva a controllare che tutto funzionasse. Ora togliamo quello che non serve e scriviamo il nostro primo `.jsx`.

## Togli i file di esempio

Cancella `src/App.css`, `src/index.css`, la cartella `src/assets` e il file `public/icons.svg`. Poi crea la cartella `src/stili` con dentro `base.css`:

```file src/stili/base.css
```

In `main.jsx` cambia la riga che importa il CSS:

```file src/main.jsx righe=1-4
```

In `index.html` metti `lang="it"` e il titolo `Rubrica`. La lingua serve ai lettori di schermo e al correttore del browser.

## Il primo componente

```file src/App.jsx
```

Un **componente** è una [funzione](#js-funzioni) che restituisce un pezzo di pagina. Il suo nome comincia con la maiuscola: è così che React distingue `<App />` da un normale tag HTML come `<main>`.

Quello che sembra HTML dentro il `return` si chiama **JSX**. È JavaScript scritto in modo comodo. Premi **Vedi il JavaScript** sopra il codice: ogni tag diventa una chiamata di funzione.

## Le regole del JSX

| Regola | Scrivi | Non scrivere |
|---|---|---|
| Un solo elemento esterno | `<><h1>Ciao</h1><p>Testo</p></>` | `<h1>Ciao</h1><p>Testo</p>` |
| Ogni tag si chiude | `<img />`, `<br />` | `<img>`, `<br>` |
| `class` diventa `className` | `<p className="nota">` | `<p class="nota">` |
| `for` diventa `htmlFor` | `<label htmlFor="nome">` | `<label for="nome">` |
| Il JavaScript va tra graffe | `<h1>{titolo}</h1>` | `<h1>titolo</h1>` |

Tra le graffe puoi mettere qualsiasi **espressione**, cioè codice che produce un valore: `{titolo}`, `{2 + 3}`, `{titolo.toUpperCase()}`. Non puoi metterci un `if` o un ciclo `for`. Per quelli ci sono altre strade, che vedremo.

Il tag vuoto `<>…</>` si chiama **frammento**: raggruppa gli elementi senza aggiungere niente alla pagina.

:::esercizio Prova tu
Mostra sotto il titolo la data di oggi. Puoi ottenerla con `new Date().toLocaleDateString('it-IT')`.
???
```jsx
function App() {
  const titolo = 'La mia rubrica'
  const oggi = new Date().toLocaleDateString('it-IT')

  return (
    <main>
      <h1>{titolo}</h1>
      <p>Oggi è il {oggi}</p>
    </main>
  )
}
```
:::
