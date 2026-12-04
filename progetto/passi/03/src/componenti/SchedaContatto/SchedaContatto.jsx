function SchedaContatto() {
  const contatto = {
    nome: 'Anna',
    cognome: 'Bianchi',
    telefono: '333 000 0101',
    email: 'anna@example.com',
  }

  return (
    <article>
      <h2>
        {contatto.nome} {contatto.cognome}
      </h2>
      <p>{contatto.telefono}</p>
      <p>{contatto.email}</p>
    </article>
  )
}

export default SchedaContatto
