import stili from './Pagina.module.css'

function Pagina({ titolo, azioni, children }) {
  return (
    <section>
      <header className={stili.testa}>
        <h1 className={stili.titolo}>{titolo}</h1>
        {azioni}
      </header>
      {children}
    </section>
  )
}

export default Pagina
