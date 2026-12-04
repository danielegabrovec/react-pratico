# TypeScript con React

TypeScript è JavaScript con i **tipi**: dici che cosa contiene un dato, e l’editor ti avvisa mentre scrivi se lo usi male. Nel browser arriva JavaScript normale.

## Le props con un tipo

```tsx viva
type Contatto = {
  id: number
  nome: string
  telefono?: string
}

type Props = {
  contatto: Contatto
  alScegliere: (id: number) => void
}

function Scheda({ contatto, alScegliere }: Props) {
  return (
    <p>
      {contatto.nome} {contatto.telefono ?? 'senza numero'}{' '}
      <button onClick={() => alScegliere(contatto.id)}>Scegli</button>
    </p>
  )
}

export default function App() {
  return <Scheda contatto={{ id: 1, nome: 'Anna' }} alScegliere={(id) => console.log('scelto', id)} />
}
```

Il punto interrogativo segna una voce che può mancare. Se sbagli un nome o un tipo, gli errori sono precisi:

```testo
Property 'nme' does not exist on type 'Contatto'. Did you mean 'nome'?
Type 'string' is not assignable to type 'number'.
```

## Stato ed eventi

Spesso il tipo si ricava da solo. Scrivilo quando il valore iniziale non basta a capirlo:

```tsx viva
import { useState, type ChangeEvent } from 'react'

type Fase = 'pronto' | 'invio' | 'fatto'

export default function Modulo() {
  const [nome, setNome] = useState('')            // testo: si capisce da solo
  const [fase, setFase] = useState<Fase>('pronto') // solo uno di questi tre
  const [nomi, setNomi] = useState<string[]>([])   // un elenco vuoto non dice niente

  const cambia = (e: ChangeEvent<HTMLInputElement>) => setNome(e.target.value)

  function aggiungi() {
    setNomi([...nomi, nome])
    setFase('fatto')
  }

  return (
    <>
      <input value={nome} onChange={cambia} aria-label="Nome" />
      <button onClick={aggiungi}>Aggiungi</button>
      <p>{fase}: {nomi.join(', ')}</p>
    </>
  )
}
```

Gli altri casi, con il codice pronto, sono nella [tabella TSX](#t-tsx). Le basi del linguaggio sono nella [tabella TypeScript](#t-ts).

## Cominciare

Per un progetto nuovo c’è il modello con TypeScript:

```terminale
npm create vite@latest rubrica -- --template react-ts
```

Un progetto in JavaScript si converte **un file alla volta**: Vite accetta file `.jsx` e `.tsx` insieme. Per la rubrica servono un pacchetto e un file di impostazioni nella cartella principale:

```terminale
npm install -D typescript
```

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ESNext", "DOM", "DOM.Iterable"],
    "types": ["vite/client"],
    "jsx": "react-jsx",
    "allowJs": true,
    "allowImportingTsExtensions": true,
    "strict": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

Il file si chiama `tsconfig.json`. Poi comincia dai componenti piccoli: rinomina `Avatar.jsx` in `Avatar.tsx`, aggiorna i due file che lo importano e scrivi il tipo delle props.

```tsx
type Props = {
  nome: string
  cognome: string
  misura?: number
}

function Avatar({ nome, cognome, misura = 46 }: Props) {
```

Vite toglie i tipi ma non li controlla. Il controllo lo fa questo comando:

```terminale
npx tsc
```

Se non stampa niente, è tutto a posto.

## Conviene?

Sì, se il progetto cresce o ci lavorano più persone: i tipi spiegano i dati e ti seguono quando rinomini qualcosa. Per provare un’idea in un pomeriggio, JavaScript basta.

:::esercizio Prova tu
Nel primo esempio aggiungi al contatto un `gruppo`, che può essere solo `Amici` oppure `Lavoro`.
???
```tsx
type Contatto = {
  id: number
  nome: string
  telefono?: string
  gruppo: 'Amici' | 'Lavoro'
}
```

Adesso `App` segnala un errore finché non scrivi anche `gruppo: 'Amici'`.
:::
