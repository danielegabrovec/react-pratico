export function filtraContatti(contatti, testo) {
  const cercato = testo.trim().toLowerCase()

  return contatti.filter((contatto) =>
    `${contatto.nome} ${contatto.cognome} ${contatto.telefono}`
      .toLowerCase()
      .includes(cercato),
  )
}

const cognomeENome = (contatto) => `${contatto.cognome} ${contatto.nome}`.trim()

export function dividiPerLettera(contatti) {
  const ordinati = contatti.toSorted((a, b) =>
    cognomeENome(a).localeCompare(cognomeENome(b), 'it'),
  )
  const gruppi = Object.groupBy(ordinati, (contatto) =>
    cognomeENome(contatto)[0].toUpperCase(),
  )

  return Object.entries(gruppi)
}
