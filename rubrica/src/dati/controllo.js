export const gruppi = ['Famiglia', 'Amici', 'Lavoro']

export const contattoVuoto = {
  nome: '',
  cognome: '',
  telefono: '',
  email: '',
  gruppo: 'Amici',
  preferito: false,
  note: '',
}

export function controllaContatto(contatto) {
  const errori = {}

  if (contatto.nome.trim() === '') {
    errori.nome = 'Scrivi il nome.'
  }
  if (!/^\+?[\d ]{5,}$/.test(contatto.telefono.trim())) {
    errori.telefono = 'Scrivi almeno 5 cifre. Sono ammessi spazi e il + iniziale.'
  }
  if (contatto.email !== '' && !contatto.email.includes('@')) {
    errori.email = 'Nell’indirizzo manca la @.'
  }

  return errori
}
