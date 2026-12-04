import { useEffect, useState } from 'react'
import * as api from './api.js'
import { ContattiContext } from './ContattiContext.js'

function ContattiProvider({ children }) {
  const [contatti, setContatti] = useState([])
  const [caricato, setCaricato] = useState(false)
  const [errore, setErrore] = useState('')

  useEffect(() => {
    async function carica() {
      try {
        setContatti(await api.leggiContatti())
      } catch (problema) {
        setErrore(problema.message)
      } finally {
        setCaricato(true)
      }
    }

    carica()
  }, [])

  // Esegue una richiesta al server. Se fallisce, mostra l’errore e restituisce false.
  async function prova(richiesta) {
    setErrore('')
    try {
      await richiesta()
      return true
    } catch (problema) {
      setErrore(problema.message)
      return false
    }
  }

  const aggiungi = (dati) =>
    prova(async () => {
      const nuovo = await api.creaContatto(dati)
      setContatti((attuali) => [...attuali, nuovo])
    })

  const modifica = (id, dati) =>
    prova(async () => {
      const salvato = await api.salvaContatto(id, dati)
      setContatti((attuali) =>
        attuali.map((contatto) => (contatto.id === id ? salvato : contatto)),
      )
    })

  const elimina = (id) =>
    prova(async () => {
      await api.eliminaContatto(id)
      setContatti((attuali) => attuali.filter((contatto) => contatto.id !== id))
    })

  const cambiaPreferito = (id) => {
    const contatto = contatti.find((uno) => uno.id === id)
    return modifica(id, { ...contatto, preferito: !contatto.preferito })
  }

  return (
    <ContattiContext
      value={{
        contatti,
        caricato,
        errore,
        aggiungi,
        modifica,
        elimina,
        cambiaPreferito,
      }}
    >
      {children}
    </ContattiContext>
  )
}

export default ContattiProvider
