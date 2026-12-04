import stili from './Scelta.module.css'

function Scelta({ titolo, opzioni, valore, alCambio }) {
  return (
    <fieldset className={stili.scelta}>
      <legend>{titolo}</legend>
      {opzioni.map((opzione) => (
        <label key={opzione.valore} className={stili.opzione}>
          <input
            type="radio"
            name={titolo}
            value={opzione.valore}
            checked={opzione.valore === valore}
            onChange={() => alCambio(opzione.valore)}
          />
          {opzione.testo}
        </label>
      ))}
    </fieldset>
  )
}

export default Scelta
