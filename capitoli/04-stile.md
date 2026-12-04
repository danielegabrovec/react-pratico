# Lo stile dentro il JSX

La scheda funziona ma è testo nudo. In React lo stile arriva a un elemento in tre modi. Nella scheda li usiamo con criterio: ognuno ha il suo compito.

## La regola pratica

| Modo | Si scrive | Quando |
|---|---|---|
| CSS Module | `className={stili.scheda}` | quasi sempre |
| Stile in linea | `style={{ backgroundColor: colore }}` | il valore lo calcola JavaScript |
| CSS generale | `import './stili/base.css'` | colori, caratteri e regole valide ovunque |

## Il foglio di stile vive accanto al componente

```testo disegno
SchedaContatto
├── SchedaContatto.jsx
└── SchedaContatto.module.css
```

```file src/componenti/SchedaContatto/SchedaContatto.module.css
```

È CSS normale. A fare la differenza è il nome del file, che finisce con `.module.css`: Vite lo trasforma in un oggetto JavaScript con dentro i nomi delle classi.

```file src/componenti/SchedaContatto/SchedaContatto.jsx
```

Premi `stili.scheda` nel codice: compare la regola CSS. Poi premi **Mostralo nell’app** e vedi quale elemento la usa.

Perché non scrivere `className="scheda"`? Perché un altro componente potrebbe avere una classe `scheda` e i due stili si mescolerebbero. Con il modulo ogni classe riceve un nome unico, per esempio `_scheda_x7k2p_1`. Puoi usare nomi semplici senza preoccuparti degli altri file.

## Le due graffe di `style`

`style={{ backgroundColor: contatto.colore }}` ha due coppie di graffe con compiti diversi. La prima apre il JavaScript dentro il JSX. La seconda è un [oggetto](#js-oggetti). Le proprietà CSS si scrivono senza trattino: `background-color` diventa `backgroundColor`.

Qui lo stile in linea è la scelta giusta: il colore cambia da persona a persona, quindi non può stare scritto nel foglio CSS.

## I colori in un posto solo

```file src/stili/base.css righe=1-12
```

I nomi che cominciano con `--` sono **variabili CSS**. Ogni componente le usa con `var(--blu)`. Se cambi il blu qui, cambia in tutta l’app.

:::esercizio Prova tu
Nella scheda File apri `base.css`, premi **Modifica** e cambia `--raggio` in `26px`. Poi dai alla classe `.nome` un colore preso dalle variabili.
???
```css
.nome {
  font-size: 1.1rem;
  color: var(--blu);
}
```

Gli angoli cambiano ovunque compaia `var(--raggio)`, anche se hai modificato una riga sola.
:::
