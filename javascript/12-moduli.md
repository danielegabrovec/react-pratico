# Moduli: `import` ed `export`

Ogni file JavaScript è un **modulo**: ciò che scrivi dentro resta lì, finché non lo esporti.

## I due modi di esportare

| | Esportazione con nome | Esportazione predefinita |
|---|---|---|
| Nel file | `export const gruppi = […]` | `export default Menu` |
| Quante per file | quante vuoi | una sola |
| Chi importa | `import { gruppi } from './controllo.js'` | `import Menu from './Menu.jsx'` |
| Il nome | deve essere quello esatto | lo sceglie chi importa |

Nella rubrica i componenti usano l’esportazione predefinita, perché c’è un componente per file. Le funzioni sui dati usano quella con nome.

## Il percorso

```js
import stili from './Menu.module.css'
import Icona from '../Icona/Icona.jsx'
import { useState } from 'react'
```

- `./` parte dalla cartella del file in cui scrivi.
- `../` sale di una cartella. `../../` sale di due.
- Senza punti è un **pacchetto**, cercato in `node_modules`.

## Passare oltre

```js
export { default as Menu } from './Menu/Menu.jsx'
```

Prende l’esportazione predefinita di `Menu.jsx` e la offre con il nome `Menu`. È così che funziona la vetrina `componenti/index.js`.

## Tutto insieme

```js
import * as api from './api.js'
```

Raccoglie tutte le esportazioni in un oggetto: poi scrivi `api.leggiContatti()`.
