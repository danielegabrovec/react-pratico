import { useEffect, useState } from 'react'

export function useStatoSalvato(chiave, iniziale) {
  const [valore, setValore] = useState(() => {
    const salvato = localStorage.getItem(chiave)
    return salvato === null ? iniziale : JSON.parse(salvato)
  })

  useEffect(() => {
    localStorage.setItem(chiave, JSON.stringify(valore))
  }, [chiave, valore])

  return [valore, setValore]
}
