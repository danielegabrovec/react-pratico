import stili from './Avatar.module.css'

function Avatar({ nome, cognome, misura = 46 }) {
  const iniziali = `${nome[0] ?? ''}${cognome[0] ?? ''}`
  const tinta = (nome.length * 47 + cognome.length * 83) % 360

  return (
    <span
      className={stili.avatar}
      style={{
        width: misura,
        height: misura,
        fontSize: misura * 0.38,
        backgroundColor: `hsl(${tinta} 42% 38%)`,
      }}
      aria-hidden="true"
    >
      {iniziali}
    </span>
  )
}

export default Avatar
