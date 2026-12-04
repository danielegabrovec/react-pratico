# Prove automatiche

Ogni volta che cambi la rubrica dovresti ricontrollare tutto a mano. Una **prova automatica** lo fa al posto tuo in due secondi.

## Preparare il progetto

```terminale
npm install -D vitest jsdom @testing-library/react @testing-library/user-event
```

Vitest esegue le prove, jsdom finge un browser e Testing Library usa i componenti come farebbe una persona. In `vite.config.js` cambia la seconda riga e si aggiunge la voce `test`:

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
  test: { environment: 'jsdom', globals: true },
})
```

## Provare una funzione

Il file si chiama come quello da provare, con `.test` in più: `src/dati/strumenti.test.js`.

```js
import { expect, test } from 'vitest'
import { filtraContatti } from './strumenti.js'

const contatti = [
  { nome: 'Anna', cognome: 'Bianchi', telefono: '333 000 0101' },
  { nome: 'Marco', cognome: 'Rossi', telefono: '333 000 0102' },
]

test('trova un contatto senza badare alle maiuscole', () => {
  expect(filtraContatti(contatti, 'BIAN')).toEqual([contatti[0]])
})

test('trova un contatto dal numero', () => {
  expect(filtraContatti(contatti, '0102')).toEqual([contatti[1]])
})
```

Ogni prova dice che cosa fa e che cosa ti aspetti.

## Provare un componente

`src/componenti/ModuloContatto/ModuloContatto.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { contattoVuoto } from '../../dati/controllo.js'
import ModuloContatto from './ModuloContatto.jsx'

test('senza nome non salva e spiega perché', async () => {
  const salva = vi.fn()
  render(<ModuloContatto iniziale={contattoVuoto} testoBottone="Aggiungi" alSalvare={salva} />)

  await userEvent.click(screen.getByRole('button', { name: 'Aggiungi' }))

  expect(screen.getByText('Scrivi il nome.')).toBeTruthy()
  expect(salva).not.toHaveBeenCalled()
})

test('con i dati giusti salva il contatto', async () => {
  const salva = vi.fn()
  render(<ModuloContatto iniziale={contattoVuoto} testoBottone="Aggiungi" alSalvare={salva} />)

  await userEvent.type(screen.getByLabelText('Nome'), 'Anna')
  await userEvent.type(screen.getByLabelText('Telefono'), '333 000 0101')
  await userEvent.click(screen.getByRole('button', { name: 'Aggiungi' }))

  expect(salva).toHaveBeenCalledWith({ ...contattoVuoto, nome: 'Anna', telefono: '333 000 0101' })
})
```

- `render` disegna il componente.
- `screen` trova gli elementi per ruolo, etichetta o testo. Se non li trova, forse anche chi usa un lettore di schermo non li trova.
- `vi.fn()` è una funzione finta che ricorda come è stata chiamata.

## Eseguire

```terminale
npx vitest
```

```testo
 Test Files  2 passed (2)
      Tests  4 passed (4)
```

Il comando resta acceso e ripete le prove a ogni salvataggio. Se qualcuno cambia il messaggio d’errore in «Manca il nome.», la prova si ferma:

```testo
 × senza nome non salva e spiega perché
TestingLibraryElementError: Unable to find an element with the text: Scrivi il nome.
```

## Che cosa provare

1. Le funzioni con regole: controlli, calcoli, filtri.
2. I percorsi importanti: aggiungere, modificare, eliminare.
3. Ogni errore che hai corretto, così non torna.

Non provare i dettagli interni, come il nome di uno stato: la prova si romperebbe anche quando l’app funziona. Per percorrere l’app intera in un browser vero si usa [Playwright](https://playwright.dev).

:::esercizio Prova tu
Scrivi una prova per `controllaContatto`: un’email senza chiocciola deve dare un errore.
???
```js
import { expect, test } from 'vitest'
import { contattoVuoto, controllaContatto } from './controllo.js'

test('segnala un indirizzo senza chiocciola', () => {
  const errori = controllaContatto({ ...contattoVuoto, email: 'anna' })
  expect(errori.email).toBe('Nell’indirizzo manca la @.')
})
```
:::
