import { useState } from 'react'
import { Bottone, Pagina } from '../../componenti'

function Ricette() {
  const [porzioni, setPorzioni] = useState(2)

  return (
    <Pagina
      titolo="Pasta al pomodoro"
      azioni={
        <Bottone icona="piu" onClick={() => setPorzioni(porzioni + 1)}>
          Una porzione in più
        </Bottone>
      }
    >
      <p>Porzioni: {porzioni}</p>
      <p>Pasta: {porzioni * 90} g</p>
      <p>Pomodoro: {porzioni * 110} g</p>
    </Pagina>
  )
}

export default Ricette
