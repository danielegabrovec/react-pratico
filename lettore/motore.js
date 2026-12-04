// Fa girare il progetto dentro il libro: trasforma i .jsx in JavaScript,
// rende unici i nomi dei CSS Module e monta tutto in un riquadro separato.
import { transform } from 'sucrase'

const trasforma = (codice, file, altre = []) => transform(codice, {
  transforms: [...(/\.m?ts$/.test(file) ? [] : ['jsx']), ...(/\.tsx?$/.test(file) ? ['typescript'] : []), ...altre],
  jsxRuntime: 'automatic', production: true, disableESTransforms: true, filePath: file,
}).code

export const jsxInJs = (codice, file = 'codice.jsx') => trasforma(codice, file)

export const normale = (da, verso) => {
  const pezzi = da.split('/').slice(0, -1)
  for (const p of verso.split('/')) {
    if (p === '..') pezzi.pop()
    else if (p !== '.') pezzi.push(p)
  }
  return pezzi.join('/')
}

export function risolvi(progetto, da, verso) {
  const base = verso.startsWith('/') ? verso.slice(1) : normale(da, verso)
  return ['', '.js', '.jsx', '.ts', '.tsx', '/index.js', '/index.jsx'].map((fine) => base + fine).find((p) => p in progetto)
}

// .voce diventa .Menu_voce: così due cartelle possono usare lo stesso nome.
export function moduloCss(css, percorso) {
  const prefisso = percorso.split('/').pop().replace('.module.css', '')
  const nomi = {}
  const senza = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const uscita = senza.replace(/([^{};]+)\{/g, (tutto, selettore) =>
    selettore.trim().startsWith('@') ? tutto : `${selettore.replace(/\.([A-Za-z_][\w-]*)/g, (_, nome) => {
      nomi[nome] = `${prefisso}_${nome}`
      return `.${nomi[nome]}`
    })}{`,
  )
  return { css: uscita, nomi }
}

function prepara(progetto) {
  const moduli = {}
  for (const [p, testo] of Object.entries(progetto)) {
    if (!p.startsWith('src/')) continue
    if (testo.base64) moduli[p] = { valore: `data:image/png;base64,${testo.base64}` }
    else if (p.endsWith('.svg')) moduli[p] = { valore: `data:image/svg+xml,${encodeURIComponent(testo)}` }
    else if (p.endsWith('.module.css')) moduli[p] = moduloCss(testo, p)
    else if (p.endsWith('.css')) moduli[p] = { css: testo }
    else if (/\.[jt]sx?$/.test(p)) {
      const codice = trasforma(testo.replaceAll('"/icons.svg#', '"#'), p, ['imports'])
      const legami = {}
      for (const [, verso] of codice.matchAll(/require\(['"]([^'"]+)['"]\)/g)) {
        if (!verso.startsWith('.')) continue
        const trovato = risolvi(progetto, p, verso)
        if (!trovato) throw new Error(`${p}: non trovo il file ${verso}`)
        legami[verso] = trovato
      }
      moduli[p] = { codice, legami }
    }
  }
  return moduli
}

// Questa funzione viene copiata, come testo, dentro il riquadro.
function avvia(moduli, partenza, iniziali) {
  const di = (tipo, dati) => parent.postMessage({ rubrica: tipo, ...dati }, '*')
  const errore = (e) => di('errore', { testo: String(e?.message ?? e) })
  addEventListener('error', (e) => errore(e.error ?? e.message))
  addEventListener('unhandledrejection', (e) => errore(e.reason))

  const cassetto = {}
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (k) => (k in cassetto ? cassetto[k] : null),
      setItem: (k, v) => { cassetto[k] = String(v) },
      removeItem: (k) => { delete cassetto[k] },
      clear: () => { for (const k in cassetto) delete cassetto[k] },
    },
  })

  // Un piccolo server finto con le stesse risposte di server/server.js.
  let archivio = structuredClone(iniziali), prossimo = 100
  window.fetch = async (indirizzo, opzioni = {}) => {
    await new Promise((r) => setTimeout(r, 350))
    const metodo = opzioni.method ?? 'GET'
    const [, id] = /^\/api\/contatti(?:\/(\d+))?$/.exec(indirizzo) ?? (() => { throw new TypeError(`Nel libro risponde solo /api/contatti, non ${indirizzo}`) })()
    const dati = opzioni.body && JSON.parse(opzioni.body)
    const dove = archivio.findIndex((c) => c.id === Number(id))
    let corpo = archivio, stato = 200
    if (metodo === 'POST') { corpo = { ...dati, id: prossimo++ }; archivio.push(corpo); stato = 201 }
    else if (id && dove < 0) { corpo = { errore: 'Contatto non trovato' }; stato = 404 }
    else if (metodo === 'PUT') { corpo = archivio[dove] = { ...dati, id: Number(id) } }
    else if (metodo === 'DELETE') { archivio.splice(dove, 1); corpo = null; stato = 204 }
    return new Response(corpo && JSON.stringify(corpo), { status: stato, headers: { 'Content-Type': 'application/json' } })
  }

  const pacchetti = { ...window.__pacchetti }
  const R = pacchetti.react, router = pacchetti['react-router']
  if (router) {
    const Posizione = () => {
      const l = router.useLocation()
      const vaiA = router.useNavigate()
      R.useEffect(() => { di('indirizzo', { testo: l.pathname }) }, [l.pathname])
      R.useEffect(() => {
        const ascolta = (e) => e.data?.vai !== undefined && vaiA(e.data.vai)
        addEventListener('message', ascolta)
        return () => removeEventListener('message', ascolta)
      }, [vaiA])
      return null
    }
    pacchetti['react-router'] = {
      ...router,
      BrowserRouter: ({ children }) => R.createElement(router.MemoryRouter, null, R.createElement(Posizione), children),
    }
  }

  const pronti = {}
  const prendi = (p) => {
    if (pronti[p]) return pronti[p].exports
    const m = moduli[p]
    const modulo = (pronti[p] = { exports: {} })
    if (m.css !== undefined) {
      const foglio = document.createElement('style')
      foglio.textContent = m.css
      foglio.dataset.file = p
      document.head.append(foglio)
      modulo.exports = { __esModule: true, default: m.nomi ?? {} }
    } else if (m.valore) modulo.exports = { __esModule: true, default: m.valore }
    else {
      const chiedi = (nome) => {
        if (m.legami[nome]) return prendi(m.legami[nome])
        if (pacchetti[nome]) return pacchetti[nome]
        throw new Error(`Il libro non contiene il pacchetto «${nome}»`)
      }
      new Function('require', 'module', 'exports', m.codice)(chiedi, modulo, modulo.exports)
    }
    return modulo.exports
  }
  // I collegamenti tel: e mailto: qui restano fermi: nel tuo browser funzionano.
  addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (a && /^(tel|mailto):/.test(a.getAttribute('href'))) e.preventDefault()
  })
  addEventListener('message', (e) => {
    if (!e.data?.evidenzia) return
    document.querySelectorAll('[data-acceso]').forEach((x) => { x.style.outline = ''; x.removeAttribute('data-acceso') })
    const trovati = document.querySelectorAll(`.${CSS.escape(e.data.evidenzia)}`)
    trovati.forEach((x) => { x.dataset.acceso = ''; x.style.outline = '3px solid #e2a400' })
    trovati[0]?.scrollIntoView({ block: 'center' })
    setTimeout(() => trovati.forEach((x) => { x.style.outline = ''; x.removeAttribute('data-acceso') }), 2600)
  })
  try { prendi(partenza); di('pronto', {}) } catch (e) { errore(e) }
}

const perScript = (s) => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--')

// Negli esempi dentro il testo: misura l'altezza, raccoglie console.log, tiene fermi collegamenti e moduli.
function osserva(mostra) {
  const di = (tipo, dati) => parent.postMessage({ rubrica: tipo, ...dati }, '*')
  const riga = (valori) => {
    let [primo, ...altri] = valori
    if (typeof primo === 'string') primo = primo.replace(/%[sdo]/g, () => String(altri.shift() ?? ''))
    return [primo, ...altri].map((v) => mostra(v)).join(' ')
  }
  console.log = (...v) => di('registro', { testo: riga(v) })
  console.error = console.warn = (...v) => di('registro', { testo: riga(v).split('\n')[0], avviso: true })
  addEventListener('error', (e) => di('errore', { testo: String(e.error?.message ?? e.message) }))
  new ResizeObserver(() => di('altezza', { alto: Math.ceil(document.documentElement.getBoundingClientRect().height) })).observe(document.documentElement)
  addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (a && !a.getAttribute('href').startsWith('#')) e.preventDefault()
  })
  addEventListener('submit', (e) => { if (e.target.method !== 'dialog') e.preventDefault() })
}

const STILE_ESEMPI = `body{margin:16px;background:light-dark(#fff,#17212a);font:16px/1.5 'Segoe UI',system-ui,sans-serif}:where(button,input,select,textarea){font:inherit;margin:2px 4px 2px 0;padding:6px 12px;border:1px solid #8fa5b3;border-radius:7px}:where(button){cursor:pointer;background:light-dark(#e3edf3,#2b3d4a);color:inherit}:where(button:disabled){opacity:.55;cursor:default}:where(p){margin:8px 0}:where(ul){padding-left:22px}`

// Un esempio breve: un componente da solo, oppure HTML e CSS.
export function paginaEsempio({ ling, codice, html = '', stretta }, pacchetti, iniziali, scuro, mostra) {
  const spia = `<script>(${perScript(String(osserva))})(${perScript(String(mostra))})</script>`
  if (/^[jt]sx$/.test(ling)) {
    const pagina = paginaProgetto({
      [`src/Esempio.${ling}`]: codice,
      'src/esempio.css': STILE_ESEMPI,
      'src/main.jsx': `import { StrictMode } from 'react'\nimport { createRoot } from 'react-dom/client'\nimport { BrowserRouter } from 'react-router'\nimport './esempio.css'\nimport Esempio from './Esempio.${ling}'\ncreateRoot(document.getElementById('root')).render(${stretta ? '<StrictMode><BrowserRouter><Esempio /></BrowserRouter></StrictMode>' : '<BrowserRouter><Esempio /></BrowserRouter>'})`,
    }, pacchetti, iniziali, scuro)
    return pagina.replace('<div id="root">', () => `${spia}<div id="root">`)
  }
  const corpo = ling === 'html' ? codice : html
  const stile = ling === 'css' ? codice : ''
  const script = ling === 'js' ? `<script type="module">${perScript(codice)}</script>` : ''
  return `<!doctype html><html lang="it" style="color-scheme:${scuro ? 'dark' : 'light'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:14px;background:light-dark(#fff,#17212a);font:16px/1.5 'Segoe UI',system-ui,sans-serif}</style><style>${stile}</style></head><body>${spia}${corpo}${script}</body></html>`
}

export function paginaProgetto(progetto, pacchetti, iniziali, scuro) {
  const moduli = prepara(progetto)
  const icone = progetto['public/icons.svg'] ? `<div hidden>${progetto['public/icons.svg']}</div>` : ''
  return `<!doctype html><html lang="it" style="color-scheme:${scuro ? 'dark' : 'light'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${icone}<div id="root"></div>` +
    `<script>${perScript(pacchetti)}</script>` +
    `<script>(${perScript(String(avvia))})(${perScript(JSON.stringify(moduli))},'src/main.jsx',${perScript(JSON.stringify(iniziali))})</script></body></html>`
}
