import stili from './SchedaContatto.module.css'

function SchedaContatto() {
  const contatto = {
    nome: 'Anna',
    cognome: 'Bianchi',
    telefono: '333 000 0101',
    colore: '#7a4f9a',
  }

  return (
    <article className={stili.scheda}>
      <span className={stili.iniziali} style={{ backgroundColor: contatto.colore }}>
        {contatto.nome[0]}
        {contatto.cognome[0]}
      </span>
      <div>
        <h2 className={stili.nome}>
          {contatto.nome} {contatto.cognome}
        </h2>
        <p className={stili.telefono}>{contatto.telefono}</p>
      </div>
    </article>
  )
}

export default SchedaContatto
