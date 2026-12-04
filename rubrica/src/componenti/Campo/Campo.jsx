import { useId } from 'react'
import stili from './Campo.module.css'

function Campo({ etichetta, errore, come: Elemento = 'input', ...resto }) {
  const id = useId()

  return (
    <div className={stili.campo}>
      <label htmlFor={id}>{etichetta}</label>
      <Elemento
        id={id}
        className={stili.casella}
        aria-invalid={Boolean(errore)}
        aria-describedby={errore ? `${id}-errore` : undefined}
        {...resto}
      />
      {errore && (
        <p id={`${id}-errore`} className={stili.errore}>
          {errore}
        </p>
      )}
    </div>
  )
}

export default Campo
