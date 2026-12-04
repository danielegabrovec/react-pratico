import { useEffect, useRef } from 'react'
import stili from './Finestra.module.css'

function Finestra({ aperta, titolo, alChiudere, children }) {
  const riferimento = useRef(null)

  useEffect(() => {
    if (aperta) {
      riferimento.current.showModal()
    } else {
      riferimento.current.close()
    }
  }, [aperta])

  return (
    <dialog ref={riferimento} className={stili.finestra} onClose={alChiudere}>
      <h2 className={stili.titolo}>{titolo}</h2>
      {children}
    </dialog>
  )
}

export default Finestra
