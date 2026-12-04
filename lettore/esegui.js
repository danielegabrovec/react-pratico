// Esegue gli esempi di JavaScript e raccoglie ciò che stampano.
// Il libro usa questo stesso file quando viene costruito e quando premi «Esegui».
export function mostra(v, dentro = false, visti = []) {
  if (typeof v === 'string') return dentro ? `'${v}'` : v
  if (typeof v === 'function') return `[funzione ${v.name || 'anonima'}]`
  if (typeof v === 'bigint') return `${v}n`
  if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v)
  if (visti.includes(v)) return '[riferimento circolare]'
  const oltre = [...visti, v]
  const tipo = Object.prototype.toString.call(v).slice(8, -1)
  if (tipo === 'Date') return Number.isNaN(v.getTime()) ? 'Data non valida' : v.toISOString()
  if (tipo === 'RegExp') return String(v)
  if (tipo === 'Promise') return 'Promise'
  if (tipo === 'Error' || v instanceof Error) return `${v.name}: ${v.message}`
  if (Array.isArray(v)) return v.length ? `[ ${Array.from(v, (x) => mostra(x, true, oltre)).join(', ')} ]` : '[]'
  if (tipo === 'Map') return `Map { ${[...v].map(([k, x]) => `${mostra(k, true, oltre)} => ${mostra(x, true, oltre)}`).join(', ')} }`
  if (tipo === 'Set') return `Set { ${[...v].map((x) => mostra(x, true, oltre)).join(', ')} }`
  const voci = Object.entries(v).map(([k, x]) => `${/^[\w$]+$/.test(k) ? k : `'${k}'`}: ${mostra(x, true, oltre)}`)
  return voci.length ? `{ ${voci.join(', ')} }` : '{}'
}

// Nelle tabelle molte righe sono una sola espressione: si mostra quanto vale.
export const conUscita = (codice) => (codice.includes('console.') ? codice : `console.log(${codice}\n)`)

export async function esegui(codice) {
  const righe = []
  const scrivi = (...valori) => righe.push(valori.map((v) => mostra(v)).join(' '))
  const finta = { log: scrivi, error: scrivi, warn: scrivi, info: scrivi }
  // Si aspettano i setTimeout ancora in corso, non quelli annullati.
  const attese = new Set()
  let avvisa = () => {}
  const finita = (id) => { if (attese.delete(id) && !attese.size) avvisa() }
  const setTimeoutContato = (f, ms = 0, ...a) => {
    const id = setTimeout(() => {
      try { f(...a) } catch (e) { scrivi(`${e.name}: ${e.message}`) }
      setTimeout(finita, 0, id)
    }, ms)
    attese.add(id)
    return id
  }
  const clearTimeoutContato = (id) => { clearTimeout(id); finita(id) }
  try {
    const AsyncFunction = (async () => {}).constructor
    await new AsyncFunction('console', 'setTimeout', 'clearTimeout', codice)(finta, setTimeoutContato, clearTimeoutContato)
  } catch (e) {
    righe.push(`${e.name}: ${e.message}`)
  }
  if (attese.size) await Promise.race([new Promise((r) => { avvisa = r }), new Promise((r) => setTimeout(r, 5000))])
  return righe.join('\n')
}
