import { useContext } from 'react'
import { ContattiContext } from './ContattiContext.js'

export function useContatti() {
  return useContext(ContattiContext)
}
