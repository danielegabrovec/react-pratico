# Che cosa c’è intorno a React

React si occupa solo di ciò che si vede. Per il resto esistono centinaia di librerie. La rubrica dimostra che puoi fare molto senza: aggiungine una quando senti il problema che risolve.

## Dal problema allo strumento

| Quando | Prova |
|---|---|
| molte pagine chiedono dati al server e li vuoi sempre aggiornati | [TanStack Query](https://tanstack.com/query) |
| molti dati condivisi cambiano spesso e il contesto rallenta | [Zustand](https://zustand.docs.pmnd.rs) |
| moduli lunghi, con decine di campi e regole | [React Hook Form](https://react-hook-form.com) con [Zod](https://zod.dev) |
| menu, finestre e schede accessibili, da vestire con il tuo CSS | [Base UI](https://base-ui.com) o [React Aria](https://react-aria.adobe.com) |
| vuoi scrivere lo stile con classi già pronte | [Tailwind CSS](https://tailwindcss.com) |
| animazioni complesse | [Motion](https://motion.dev) |
| tabelle con migliaia di righe | [TanStack Table e Virtual](https://tanstack.com) |
| un catalogo dei tuoi componenti | [Storybook](https://storybook.js.org) |
| un’app per telefono | [Expo](https://expo.dev), basato su React Native |

## Un esempio: i dati del server

Con TanStack Query il caricamento dei contatti diventa così. Attesa, errori, risposte in ritardo e copia in memoria sono compresi:

```jsx
import { useQuery } from '@tanstack/react-query'
import { leggiContatti } from '../dati/api.js'

function Contatti() {
  const { data, isPending, error } = useQuery({ queryKey: ['contatti'], queryFn: leggiContatti })

  if (isPending) return <p>Carico…</p>
  if (error) return <Avviso>{error.message}</Avviso>
  return <ElencoContatti contatti={data} />
}
```

## Quando serve un framework

La rubrica è un’app che si disegna nel browser. Va bene per strumenti interni, gestionali e tutto ciò che sta dietro una password.

Se la pagina deve comparire in Google o aprirsi subito anche su una rete lenta, conviene che il server prepari l’HTML. Lo fanno [Next.js](https://nextjs.org) e React Router nella sua modalità framework.

In questi progetti trovi i **componenti server**: girano solo sul server e possono leggere il database direttamente.

```jsx
// Questo componente non arriva mai nel browser
export default async function Contatti() {
  const contatti = await leggiDalDatabase()
  return <ElencoContatti contatti={contatti} />
}
```

Quelli che usano `useState`, effetti o eventi restano nel browser, e il loro file comincia con `'use client'`. Tutto ciò che hai imparato qui vale ancora.

## Come scegliere una libreria

1. Il problema ce l’hai adesso, o pensi che potresti averlo?
2. L’ultima versione è recente?
3. La documentazione ha un esempio che capisci in cinque minuti?
4. Se un giorno la togli, quanti file devi cambiare?

## E adesso?

Costruisci qualcosa che ti serve. Parti da una pagina sola, con dati scritti nel codice. Poi aggiungi ricerca, modulo e memoria, nell’ordine della rubrica. Gli elementi li hai già: il [capitolo 21](#c21) mostra come portarli con te, e le tabelle si aprono con il tasto <kbd>T</kbd>.

Per approfondire, la guida migliore è quella ufficiale: [react.dev](https://react.dev/learn).

:::esercizio Prova tu
Scegli uno di questi progetti e scrivi su un foglio componenti, stato e pagine: un diario, un catalogo di film, un registro delle spese.
???
Per il registro delle spese, per esempio:

- **Componenti**: `ModuloSpesa`, `ElencoSpese`, `Totale`, più `Menu`, `Pagina`, `Campo` e `Bottone` della rubrica.
- **Stato**: l’elenco delle spese, in un contesto salvato nel browser. Il mese scelto, nell’indirizzo. Il totale si calcola.
- **Pagine**: il mese, la spesa nuova, il riepilogo per categoria.
:::
