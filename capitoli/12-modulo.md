# Aggiungi un contatto

Un modulo raccoglie i dati, li controlla e li consegna. Lo dividiamo in tre elementi, ciascuno con un compito: la casella, il modulo e la pagina.

## La casella: `Campo`

```file src/componenti/Campo/Campo.jsx
```

Unisce etichetta, casella e messaggio d’errore. Due particolari:

- `useId` crea un codice unico che lega l’etichetta alla casella. Premendo la scritta «Nome» il cursore va al posto giusto.
- `come: Elemento = 'input'` prende la prop `come` e la chiama `Elemento`, con la maiuscola. Così lo stesso componente può diventare una `select` o una `textarea`.

## Le regole in un file a parte

```file src/dati/controllo.js
```

`controllaContatto` restituisce un oggetto con un messaggio per ogni campo sbagliato. Se tutto va bene l’oggetto è vuoto. Le regole stanno fuori dal modulo per un motivo preciso: nel capitolo 15 le userà anche il server.

## Il modulo

```file src/componenti/ModuloContatto/ModuloContatto.jsx
```

Una sola funzione, `cambia`, serve tutte le caselle. Ogni casella ha un `name` uguale alla voce dell’oggetto, e `[name]: value` usa quel nome come chiave. Se scrivi in «Telefono», cambia `telefono`.

`evento.preventDefault()` ferma il comportamento normale del browser, che ricaricherebbe la pagina.

React 19 ha anche un modo più corto per i moduli semplici: le [azioni](#c35).

Il modulo non sa dove finiranno i dati. Li consegna ad `alSalvare` e basta: per questo nel prossimo capitolo lo useremo anche per modificare.

## La pagina decide che cosa fare

```file src/pagine/Nuovo/Nuovo.jsx
```

`useNavigate` restituisce una funzione che cambia pagina dal codice. Dopo il salvataggio porta alla scheda appena creata.

Nel provider c’è una funzione in più:

```file src/dati/ContattiProvider.jsx righe=8-12
```

`Date.now()` è il numero di millisecondi dal 1970: come identificativo provvisorio va bene. Poi ci penserà il database.

Prova a premere «Aggiungi contatto» con le caselle vuote.

:::esercizio Prova tu
Aggiungi una regola: le note non possono superare 200 caratteri.
???
In `controllaContatto`:

```js
if (contatto.note.length > 200) {
  errori.note = 'Le note possono avere al massimo 200 caratteri.'
}
```

In `ModuloContatto` aggiungi `errore={errori.note}` alla casella delle note.
:::
