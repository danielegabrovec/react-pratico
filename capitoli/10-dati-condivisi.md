# Dati condivisi tra le pagine

Vogliamo una stella su ogni scheda. Se la premi nella pagina Contatti, la persona deve comparire anche in Preferiti. Le due pagine devono quindi guardare **gli stessi dati**.

## Il problema di passare tutto a mano

Potremmo tenere i contatti in `App` e passarli come props: da `App` alla pagina, dalla pagina all’elenco, dall’elenco alla scheda. Funziona, ma ogni componente di mezzo deve trasportare cose che non usa. Il **contesto** evita il trasporto: chi sta sopra offre i dati, chi sta sotto li prende.

## Tre file piccoli

Il contesto, cioè il canale:

```file src/dati/ContattiContext.js
```

Il componente che conserva i dati e li offre:

```file src/dati/ContattiProvider.jsx
```

E la scorciatoia per prenderli:

```file src/dati/useContatti.js
```

Una funzione che comincia con `use` e usa gli strumenti di React si chiama **hook**. Gli hook si chiamano sempre all’inizio del componente, mai dentro un `if` o un ciclo.

## Cambiare un contatto senza modificarlo

La parte più importante è in `cambiaPreferito`:

```file src/dati/ContattiProvider.jsx righe=8-16
```

Non scriviamo `contatto.preferito = true`. React si accorge di un cambiamento solo se riceve un oggetto **nuovo**. Per questo `map` crea un altro elenco e `{ ...contatto, preferito: … }` crea una copia del contatto con una voce diversa. I tre puntini sono spiegati in [copiare con i tre puntini](#js-spread).

`attuali` è l’elenco più recente: passando una funzione a `setContatti` sei sicuro di partire da quello. Altri esempi sono in [oggetti ed elenchi nello stato](#c24).

## Avvolgi l’app

```file src/main.jsx righe=8-16
```

## Usa i dati dove servono

```file src/componenti/SchedaContatto/SchedaContatto.jsx
```

`aria-pressed` e `aria-label` dicono ai lettori di schermo che cosa fa la stella e se è accesa. Chi vede la stella piena lo capisce dal disegno, gli altri lo ascoltano.

Prova: accendi una stella nell’app, poi apri Preferiti.

:::esercizio Prova tu
Mostra nel titolo della pagina Preferiti quanti sono, per esempio «Preferiti (3)».
???
```jsx
<Pagina titolo={`Preferiti (${preferiti.length})`}>
```

Il numero si aggiorna da solo quando accendi o spegni una stella, perché viene calcolato a ogni disegno.
:::
