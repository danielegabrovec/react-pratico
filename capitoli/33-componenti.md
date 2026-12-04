# Componenti ben fatti

Un elemento è riutilizzabile quando funziona in una pagina che non avevi previsto. Queste regole lo rendono possibile.

## Lascia uno spazio vuoto

Un componente pieno di opzioni (`titolo`, `sottotitolo`, `conIcona`, `conPulsante`…) non basta mai. Uno che accetta **elementi** basta quasi sempre:

```jsx viva
function Riquadro({ titolo, azioni, children }) {
  return (
    <section style={{ border: '1px solid #8fa5b3', borderRadius: 10, padding: '4px 14px' }}>
      <h3>{titolo} {azioni}</h3>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <Riquadro titolo="Anna" azioni={<button>Chiama</button>}>
      <p>Qui puoi mettere qualsiasi cosa.</p>
    </Riquadro>
  )
}
```

## Passa avanti ciò che non conosci

`...resto` consegna al tag tutte le altre props. Così il componente accetta `disabled`, `onClick` e `aria-label` senza nominarli:

```jsx viva
function Bottone({ variante = 'pieno', style, ...resto }) {
  const sfondo = variante === 'pieno' ? 'teal' : 'transparent'
  return <button type="button" style={{ background: sfondo, color: variante === 'pieno' ? 'white' : 'inherit', ...style }} {...resto} />
}

export default function App() {
  return (
    <>
      <Bottone onClick={() => console.log('salvato')}>Salva</Bottone>
      <Bottone variante="leggero" disabled title="Non ancora">Elimina</Bottone>
    </>
  )
}
```

## Chi comanda il valore?

Un campo può essere **controllato** (il valore lo decide il genitore) oppure **libero** (lo tiene per sé). Il primo è più flessibile, il secondo si usa con meno codice:

```jsx viva
import { useState } from 'react'

function Interruttore({ acceso, alCambio, children }) {
  return <button aria-pressed={acceso} onClick={() => alCambio(!acceso)}>{children}: {acceso ? 'sì' : 'no'}</button>
}

export default function App() {
  const [audio, setAudio] = useState(true)
  return (
    <>
      <Interruttore acceso={audio} alCambio={setAudio}>Audio</Interruttore>
      <button onClick={() => setAudio(false)}>Silenzio</button>
      <label><input type="checkbox" defaultChecked /> Libero: il valore lo sa solo la casella</label>
    </>
  )
}
```

Nel dubbio scegli controllato: il genitore può leggere il valore, cambiarlo e azzerarlo.

## Mai un componente dentro un altro

Prova a scrivere una parola intera:

```jsx viva
import { useState } from 'react'

export default function App() {
  const [nome, setNome] = useState('')

  function Casella() { // sbagliato: nasce di nuovo a ogni disegno
    return <input value={nome} onChange={(e) => setNome(e.target.value)} aria-label="Nome" />
  }

  return <><Casella /><p>Ciao {nome}</p></>
}
```

Il cursore scappa a ogni lettera. Per React `Casella` è ogni volta un componente nuovo, quindi butta via la casella e ne crea un’altra. I componenti si scrivono **fuori**, uno accanto all’altro.

## Nella rubrica

`Campo` usa tutte queste idee. `come` sceglie il tag, `...resto` gli passa il necessario e il valore lo decide il modulo:

```file src/componenti/Campo/Campo.jsx
```

| Prima di creare un componente, chiediti | Se la risposta è no |
|---|---|
| si usa in almeno due punti, o rende più chiaro il file? | lascialo dov’è |
| il nome dice che cos’è? | forse fa due cose: dividilo |
| funziona senza sapere in che pagina si trova? | passa con le props ciò che gli serve |

:::esercizio Prova tu
Crea `Riga`, che mostra un’etichetta a sinistra e qualsiasi contenuto a destra.
???
```jsx viva
function Riga({ etichetta, children }) {
  return (
    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span>{etichetta}</span>
      <span>{children}</span>
    </p>
  )
}

export default function App() {
  return (
    <>
      <Riga etichetta="Telefono">333 000 0101</Riga>
      <Riga etichetta="Preferito"><input type="checkbox" aria-label="Preferito" /></Riga>
    </>
  )
}
```
:::
