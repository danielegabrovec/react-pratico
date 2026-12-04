# Il primo elemento nella sua cartella

Una rubrica è fatta di schede. Invece di scrivere la scheda dentro `App`, le diamo una cartella tutta sua. Da qui in poi seguiamo sempre la stessa regola: **un elemento, una cartella**.

```testo disegno
src
├── App.jsx
└── componenti
    └── SchedaContatto
        └── SchedaContatto.jsx
```

Cartella e file hanno lo stesso nome del componente. Quando cerchi la scheda, sai già dov’è.

## Scrivi la scheda

```file src/componenti/SchedaContatto/SchedaContatto.jsx
```

I dati stanno in un [oggetto](#js-oggetti). Con il punto prendi una voce alla volta: `contatto.nome` vale `'Anna'`.

L’ultima riga rende il componente disponibile agli altri file. Senza `export`, resterebbe chiuso qui dentro.

## Prendila da un’altra cartella

```file src/App.jsx
```

La prima riga dice a JavaScript dove trovare la scheda. Il percorso parte **dal file in cui stai scrivendo**:

| Simbolo | Significato | Da `src/App.jsx` porta a |
|---|---|---|
| `./` | questa cartella | `src/` |
| `./componenti/` | una cartella dentro questa | `src/componenti/` |
| `../` | la cartella che contiene questa | la cartella del progetto |

Premi il percorso nel codice qui sopra: si apre il file che viene importato.

Dopo l’importazione, `<SchedaContatto />` si usa come un tag qualsiasi. Nell’app compare due volte, con lo stesso contenuto. Nel capitolo 5 daremo a ognuna i suoi dati.

:::attenzione Se vedi «Failed to resolve import»
Il percorso è sbagliato. Controlla maiuscole e minuscole: Windows perdona `schedacontatto.jsx`, i server su cui pubblicherai l’app no.
:::

:::esercizio Prova tu
Crea un componente `Saluto` nella cartella `src/componenti/Saluto` e mostralo sopra le schede.
???
Nel file `src/componenti/Saluto/Saluto.jsx`:

```jsx
function Saluto() {
  return <p>Buongiorno!</p>
}

export default Saluto
```

In `App.jsx` aggiungi `import Saluto from './componenti/Saluto/Saluto.jsx'` e metti `<Saluto />` sotto il titolo.
:::
