import stili from './Avviso.module.css'

function Avviso({ children }) {
  return (
    <p className={stili.avviso} role="alert">
      {children}
    </p>
  )
}

export default Avviso
