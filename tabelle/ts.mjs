export const intro = 'TypeScript aggiunge i tipi a JavaScript: gli errori li vedi mentre scrivi. Tutti gli esempi passano il controllo del compilatore. Dove c’è `@ts-expect-error`, la riga sotto è sbagliata apposta.'

export const tabelle = [
  ['Tipi di base', [
    ['string, number, boolean', 'I tre tipi più comuni. Si scrivono dopo i due punti.', `const nome: string = 'Anna'
const eta: number = 30
const attivo: boolean = true`],
    ['tipo ricavato', 'Quasi sempre TypeScript capisce da solo. Scrivi il tipo solo dove serve.', `const nome = 'Anna' // string
const numeri = [1, 2, 3] // number[]

// @ts-expect-error: un numero non è un testo
numeri.push('quattro')`, { cerca: 'inferenza automatico' }],
    ['elenco', 'Le quadre vanno dopo il tipo.', `const nomi: string[] = ['Anna', 'Marco']
const voti: Array<number> = [8, 9]`, { cerca: 'array' }],
    ['elenco in sola lettura', 'Nessuno può aggiungere o togliere. Adatto allo stato di React.', `const nomi: readonly string[] = ['Anna']

// @ts-expect-error: push modificherebbe l'elenco
nomi.push('Marco')`, { cerca: 'readonly' }],
    ['coppia', 'Numero fisso di valori, ognuno con il suo tipo.', `const punto: [number, number] = [12, 40]
const [x, y] = punto`, { cerca: 'tupla tuple' }],
    ['null e undefined', 'Vanno dichiarati, così non te li dimentichi.', `let scelto: string | null = null
scelto = 'Anna'`],
    ['any', 'Spegne i controlli. Evitalo: di solito serve `unknown`.', `const dato: any = JSON.parse('{}')
dato.qualsiasi.cosa // nessun avviso, errore quando gira`],
    ['unknown', 'Può essere qualsiasi cosa, ma devi controllare prima di usarlo.', `function lunghezza(valore: unknown) {
  return typeof valore === 'string' ? valore.length : 0
}`],
    ['never', 'Il tipo di ciò che non può succedere.', `function fallisci(messaggio: string): never {
  throw new Error(messaggio)
}`],
  ]],
  ['Oggetti', [
    ['type', 'Dà un nome alla forma di un oggetto.', `type Persona = {
  id: number
  nome: string
}

const anna: Persona = { id: 1, nome: 'Anna' }`],
    ['interface', 'Come `type` per gli oggetti, e si può estendere.', `interface Persona {
  id: number
  nome: string
}

interface Cliente extends Persona {
  sconto: number
}`],
    ['voce facoltativa', 'Il punto interrogativo: la voce può mancare.', `type Persona = { nome: string; email?: string }

const anna: Persona = { nome: 'Anna' }
const lettere = anna.email?.length ?? 0`, { cerca: 'opzionale' }],
    ['readonly', 'La voce non si può riassegnare.', `type Persona = { readonly id: number; nome: string }

const anna: Persona = { id: 1, nome: 'Anna' }
// @ts-expect-error: id è in sola lettura
anna.id = 2`],
    ['Record', 'Un oggetto con chiavi e valori di tipo noto.', `const errori: Record<string, string> = {}
errori.nome = 'Scrivi il nome.'`, { cerca: 'dizionario mappa' }],
    ['Record con chiavi precise', 'Se ne manca una, te lo dice.', `type Gruppo = 'amici' | 'lavoro'

const colori: Record<Gruppo, string> = {
  amici: 'verde',
  lavoro: 'blu',
}`],
    ['unire due tipi', 'Il risultato ha le voci di entrambi.', `type Persona = { nome: string }
type ConId = { id: number }
type PersonaSalvata = Persona & ConId

const anna: PersonaSalvata = { id: 1, nome: 'Anna' }`, { cerca: 'intersezione' }],
  ]],
  ['Scelte tra valori', [
    ['uno tra questi testi', 'Accetta solo i valori elencati, e l’editor te li suggerisce.', `type Variante = 'pieno' | 'leggero' | 'pericolo'

const v: Variante = 'leggero'
// @ts-expect-error: non è nell'elenco
const w: Variante = 'grande'`, { cerca: 'unione union letterale enum' }],
    ['un tipo o un altro', 'Prima di usarlo, controlla quale.', `function scrivi(valore: string | number) {
  if (typeof valore === 'number') return valore.toFixed(2)
  return valore.toUpperCase()
}`, { cerca: 'unione restringere' }],
    ['caricamento, errore, dati', 'Ogni caso ha le sue voci: non puoi leggere i dati mentre carica.', `type Richiesta<T> =
  | { stato: 'attesa' }
  | { stato: 'errore'; messaggio: string }
  | { stato: 'pronta'; dati: T }

function descrivi(r: Richiesta<string[]>) {
  if (r.stato === 'attesa') return 'Carico…'
  if (r.stato === 'errore') return r.messaggio
  return \`\${r.dati.length} risultati\`
}`, { cerca: 'unione discriminata' }],
    ['controllo di tutti i casi', 'Se aggiungi un caso e lo dimentichi, TypeScript avvisa.', `type Tema = 'chiaro' | 'scuro'

function sfondo(t: Tema) {
  switch (t) {
    case 'chiaro': return 'white'
    case 'scuro': return 'black'
    default: return t satisfies never
  }
}`],
    ['as const', 'Blocca i valori: il tipo diventa preciso.', `const gruppi = ['Amici', 'Famiglia', 'Lavoro'] as const
type Gruppo = (typeof gruppi)[number] // 'Amici' | 'Famiglia' | 'Lavoro'

const g: Gruppo = 'Amici'`, { cerca: 'enum elenco di valori' }],
    ['in', 'Distingue due oggetti da una voce.', `type Gatto = { miagola: () => void }
type Cane = { abbaia: () => void }

function verso(animale: Gatto | Cane) {
  if ('miagola' in animale) animale.miagola()
  else animale.abbaia()
}`],
    ['controllo scritto da te', 'Una funzione che dice a TypeScript di che tipo è il valore.', `function eTesto(valore: unknown): valore is string {
  return typeof valore === 'string'
}

const misti: unknown[] = ['a', 1]
const testi = misti.filter(eTesto) // string[]`, { cerca: 'type guard' }],
  ]],
  ['Funzioni', [
    ['parametri e risultato', 'Il tipo del risultato di solito si ricava da solo.', `function somma(a: number, b: number): number {
  return a + b
}`],
    ['parametro facoltativo', 'Con il punto interrogativo o con un valore predefinito.', `function saluta(nome?: string, segno = '!') {
  return \`Ciao \${nome ?? 'amico'}\${segno}\`
}`],
    ['tipo di una funzione', 'Serve per le funzioni ricevute da fuori.', `type AlSalvare = (nome: string) => void

function salva(nome: string, alSalvare: AlSalvare) {
  alSalvare(nome)
}`, { cerca: 'callback' }],
    ['void', 'La funzione non restituisce niente di utile.', `function registra(messaggio: string): void {
  console.log(messaggio)
}`],
    ['funzione async', 'Restituisce sempre una `Promise`.', `async function leggi(id: number): Promise<string> {
  const risposta = await fetch(\`/api/contatti/\${id}\`)
  return risposta.text()
}`],
    ['oggetto come parametro', 'La forma più comoda quando i valori sono tanti.', `type Opzioni = { pagina?: number; cerca?: string }

function elenco({ pagina = 1, cerca = '' }: Opzioni = {}) {
  return \`\${cerca}, pagina \${pagina}\`
}`],
  ]],
  ['Generici', [
    ['funzione generica', '`T` sta per «il tipo che mi passi».', `function primo<T>(elenco: T[]): T | undefined {
  return elenco[0]
}

const n = primo([1, 2]) // number | undefined`],
    ['limite con extends', '`T` deve avere almeno queste voci.', `function perId<T extends { id: number }>(elenco: T[], id: number) {
  return elenco.find((x) => x.id === id)
}

perId([{ id: 1, nome: 'Anna' }], 1)?.nome`],
    ['nome di una voce', '`keyof` accetta solo nomi che esistono.', `function ordinaPer<T>(elenco: T[], campo: keyof T) {
  return elenco.toSorted((a, b) => String(a[campo]).localeCompare(String(b[campo])))
}

ordinaPer([{ nome: 'Zoe', eta: 3 }], 'nome')`, { cerca: 'keyof ordinare' }],
    ['tipo generico', 'Un modello da completare.', `type Pagina<T> = {
  righe: T[]
  totale: number
}

const p: Pagina<string> = { righe: ['Anna'], totale: 1 }`],
  ]],
  ['Ricavare un tipo da un altro', [
    ['Partial', 'Tutte le voci diventano facoltative. Comodo per le modifiche.', `type Persona = { nome: string; eta: number }

function aggiorna(p: Persona, cambi: Partial<Persona>): Persona {
  return { ...p, ...cambi }
}`],
    ['Required', 'Tutte le voci diventano obbligatorie.', `type Opzioni = { tema?: string }

const complete: Required<Opzioni> = { tema: 'scuro' }`],
    ['Omit', 'Toglie alcune voci. Per esempio un contatto nuovo, senza `id`.', `type Persona = { id: number; nome: string }
type PersonaNuova = Omit<Persona, 'id'>

const nuova: PersonaNuova = { nome: 'Anna' }`],
    ['Pick', 'Tiene solo alcune voci.', `type Persona = { id: number; nome: string; email: string }
type Breve = Pick<Persona, 'id' | 'nome'>

const b: Breve = { id: 1, nome: 'Anna' }`],
    ['typeof', 'Il tipo di un valore che esiste già.', `const contattoVuoto = { nome: '', telefono: '' }
type Contatto = typeof contattoVuoto`],
    ['keyof', 'I nomi delle voci.', `type Persona = { nome: string; eta: number }
type Campo = keyof Persona // 'nome' | 'eta'

const c: Campo = 'eta'`],
    ['Persona[\'nome\']', 'Il tipo di una voce sola.', `type Persona = { nome: string; gruppi: string[] }
type Gruppo = Persona['gruppi'][number] // string`],
    ['ReturnType', 'Il tipo restituito da una funzione. `Awaited` toglie la `Promise`.', `async function leggi() {
  return [{ id: 1, nome: 'Anna' }]
}
type Contatti = Awaited<ReturnType<typeof leggi>>`],
    ['NonNullable', 'Toglie `null` e `undefined`.', `type Forse = string | null | undefined
type Sicuro = NonNullable<Forse> // string`],
    ['Exclude ed Extract', 'Tolgono o tengono alcuni valori.', `type Stato = 'attesa' | 'pronto' | 'errore'
type SenzaErrore = Exclude<Stato, 'errore'>

const s: SenzaErrore = 'pronto'`],
    ['testo composto', 'Un testo con una forma precisa.', `type Colore = \`#\${string}\`

const blu: Colore = '#2c6285'`, { cerca: 'template literal' }],
  ]],
  ['Convincere TypeScript', [
    ['satisfies', 'Controlla la forma senza perdere i valori precisi.', `const pagine = {
  contatti: '/',
  nuovo: '/nuovo',
} satisfies Record<string, \`/\${string}\`>

pagine.nuovo // esiste, e l'editor lo suggerisce`],
    ['as', 'Dichiari tu il tipo, senza controllo. Usalo solo se sei sicuro.', `const casella = document.querySelector('#nome') as HTMLInputElement
casella.value = 'Anna'`, { cerca: 'cast conversione' }],
    ['!', 'Dichiari che il valore non è `null`.', `createRoot(document.getElementById('root')!)

declare function createRoot(dove: Element): void`, { cerca: 'non null' }],
    ['instanceof', 'Più sicuro di `as`: controlla davvero.', `const casella = document.querySelector('#nome')
if (casella instanceof HTMLInputElement) {
  casella.value = 'Anna'
}`],
    ['errore in catch', 'È `unknown`: controlla prima di leggere il messaggio.', `try {
  JSON.parse('{')
} catch (e) {
  console.log(e instanceof Error ? e.message : String(e))
}`],
    ['dati da un server', 'TypeScript si fida di te: se il server cambia, non se ne accorge.', `type Contatto = { id: number; nome: string }

async function leggi(): Promise<Contatto[]> {
  const risposta = await fetch('/api/contatti')
  return risposta.json()
}`, { cerca: 'fetch json' }],
  ]],
  ['File e impostazioni', [
    ['export type', 'Condivide un tipo con gli altri file.', `export type Contatto = {
  id: number
  nome: string
}`],
    ['import type', 'Importa solo un tipo: sparisce dal JavaScript finale.', `import type { ReactNode } from 'react'

export type Props = { children: ReactNode }`],
    ['Nuovo progetto React', 'Vite prepara tutto, controllo dei tipi compreso.', `npm create vite@latest rubrica -- --template react-ts`, { ling: 'terminale', fermo: true }],
    ['Controllare i tipi', 'Vite non li controlla mentre lavori: lo fa l’editor, o questo comando.', `npx tsc -b`, { ling: 'terminale', fermo: true }],
    ['tsconfig.json', 'Le impostazioni che contano in un progetto React.', `{
  "compilerOptions": {
    "target": "es2024",
    "lib": ["es2024", "dom"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noEmit": true
  },
  "include": ["src"]
}`, { ling: 'json', fermo: true }],
    ['variabili di Vite', 'Dichiara il tipo delle tue variabili `VITE_`.', `interface ImportMetaEnv {
  readonly VITE_INDIRIZZO_API: string
}`],
  ]],
]
