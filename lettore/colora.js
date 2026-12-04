// Legge il codice pezzo per pezzo, lo colora e riconosce i concetti di JavaScript.
// Usato sia dal libro nel browser sia dai controlli in Node.
const PAROLE = new Set('async await break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while yield'.split(' '))
const VALORI = new Set('true false null undefined NaN Infinity'.split(' '))
const METODI_ELENCO = new Set('map filter find some every reduce toSorted sort includes push forEach slice flatMap groupBy entries keys values'.split(' '))
const HOOK = /^use[A-Z]\w*$|^create(Context|Root)$/

const CONCETTO_PAROLA = {
  const: 'js-variabili', let: 'js-variabili', var: 'js-variabili',
  function: 'js-funzioni', return: 'js-funzioni',
  async: 'js-asincrona', await: 'js-asincrona',
  import: 'js-moduli', export: 'js-moduli', default: 'js-moduli', from: 'js-moduli',
  try: 'js-errori', catch: 'js-errori', finally: 'js-errori', throw: 'js-errori',
  if: 'js-condizioni', else: 'js-condizioni', switch: 'js-condizioni', case: 'js-condizioni',
  for: 'js-cicli', of: 'js-cicli', while: 'js-cicli',
}
const CONCETTO_OP = {
  '=>': 'js-frecce', '...': 'js-spread', '?.': 'js-assenti', '??': 'js-assenti', '??=': 'js-assenti',
  '?': 'js-condizioni', '&&': 'js-condizioni', '||': 'js-condizioni',
  '===': 'js-condizioni', '!==': 'js-condizioni', '!': 'js-condizioni',
}

// Parole di TypeScript: valgono solo se dopo viene un nome, perché «type» può essere anche una voce qualsiasi.
const PAROLE_TS = /^(?:type|interface|enum|namespace|declare|abstract|readonly|implements|keyof|infer|is|as|satisfies|private|public|protected|override|unique|asserts)(?=\s+[\w{['"$(])/
const TIPI = new Set('string number boolean unknown any never void object bigint symbol'.split(' '))

export function pezziJs(codice, ts = false) {
  const pezzi = []
  let i = 0
  const n = codice.length
  const metti = (t, fine) => {
    if (fine > i) pezzi.push({ t, v: codice.slice(i, fine) })
    i = Math.max(fine, i)
  }
  const ultimo = () => {
    for (let k = pezzi.length - 1; k >= 0; k--) if (pezzi[k].t !== 'spazio' && pezzi[k].t !== 'com') return pezzi[k]
  }
  const primaDiEspressione = () => {
    const u = ultimo()
    if (!u) return true
    if (u.t === 'key') return u.v !== 'this' && u.v !== 'super'
    if (u.t === 'op') return u.v !== ')' && u.v !== ']' && u.v !== '}'
    return u.t === 'testo'
  }

  // Legge JavaScript fino alla graffa di chiusura (se dentro è vero).
  function js(dentro) {
    let graffe = 0
    while (i < n) {
      const c = codice[i]
      const due = codice.slice(i, i + 2)
      if (/\s/.test(c)) { let f = i; while (f < n && /\s/.test(codice[f])) f++; metti('spazio', f) }
      else if (due === '//') { const f = codice.indexOf('\n', i); metti('com', f < 0 ? n : f) }
      else if (due === '/*') { const f = codice.indexOf('*/', i + 2); metti('com', f < 0 ? n : f + 2) }
      else if (c === "'" || c === '"') {
        let f = i + 1
        while (f < n && codice[f] !== c && codice[f] !== '\n') f += codice[f] === '\\' ? 2 : 1
        metti('str', Math.min(f + 1, n))
      } else if (c === '`') modello()
      else if (/\d/.test(c)) { let f = i; while (f < n && /[\d._a-fA-FxXen]/.test(codice[f])) f++; metti('num', f) }
      else if (/[\p{L}_$]/u.test(c)) {
        let f = i
        while (f < n && /[\p{L}\p{N}_$]/u.test(codice[f])) f++
        const v = codice.slice(i, f)
        const dopoPunto = ultimo()?.v === '.'
        const diTs = ts && !dopoPunto && (PAROLE_TS.test(codice.slice(i, f + 30)) ? 'key' : TIPI.has(v) ? 'tag' : '')
        metti(dopoPunto ? 'prop' : PAROLE.has(v) ? 'key' : VALORI.has(v) ? 'num' : diTs || 'id', f)
      } else if (c === '<' && /[\p{L}>]/u.test(codice[i + 1] ?? '') && primaDiEspressione()) elemento()
      else if (c === '/' && primaDiEspressione()) {
        let f = i + 1, classe = false
        while (f < n && codice[f] !== '\n' && (codice[f] !== '/' || classe)) {
          if (codice[f] === '\\') f++
          else if (codice[f] === '[') classe = true
          else if (codice[f] === ']') classe = false
          f++
        }
        f++
        while (f < n && /[a-z]/.test(codice[f])) f++
        metti('str', Math.min(f, n))
      } else {
        if (c === '{') graffe++
        if (c === '}') {
          if (dentro && graffe === 0) return
          graffe--
        }
        const op = ['===', '!==', '...', '??=', '=>', '?.', '??', '&&', '||', '==', '!=', '<=', '>=', '+=', '-=', '*=', '++', '--', '**'].find((o) => codice.startsWith(o, i))
        metti('op', i + (op ? op.length : 1))
      }
    }
  }
  function modello() {
    let f = i + 1
    while (f < n) {
      if (codice[f] === '\\') { f += 2; continue }
      if (codice[f] === '`') { metti('modello', f + 1); return }
      if (codice[f] === '$' && codice[f + 1] === '{') {
        metti('modello', f)
        metti('op', f + 2)
        js(true)
        if (i < n) metti('op', i + 1)
        f = i
        continue
      }
      f++
    }
    metti('modello', n)
  }
  // Legge un elemento JSX: tag di apertura, contenuto e tag di chiusura.
  function elemento() {
    metti('seg', i + 1)
    const nome = /^[\p{L}\p{N}_.$-]*/u.exec(codice.slice(i))[0]
    metti(/^\p{Lu}/u.test(nome) ? 'comp' : 'tag', i + nome.length)
    while (i < n) {
      const c = codice[i]
      if (/\s/.test(c)) { let f = i; while (f < n && /\s/.test(codice[f])) f++; metti('spazio', f) }
      else if (c === '/' && codice[i + 1] === '>') { metti('seg', i + 2); return }
      else if (c === '>') { metti('seg', i + 1); break }
      else if (c === '{') { metti('op', i + 1); js(true); if (i < n) metti('op', i + 1) }
      else if (c === '"' || c === "'") { const f = codice.indexOf(c, i + 1); metti('str', f < 0 ? n : f + 1) }
      else if (c === '=') metti('seg', i + 1)
      else { const a = /^[\p{L}\p{N}_:-]+/u.exec(codice.slice(i))?.[0] ?? c; metti('att', i + a.length) }
    }
    while (i < n) {
      if (codice.startsWith('</', i)) {
        metti('seg', i + 2)
        const chiuso = /^[\p{L}\p{N}_.$-]*/u.exec(codice.slice(i))[0]
        metti(/^\p{Lu}/u.test(chiuso) ? 'comp' : 'tag', i + chiuso.length)
        const f = codice.indexOf('>', i)
        metti('seg', f < 0 ? n : f + 1)
        return
      }
      if (codice[i] === '<') elemento()
      else if (codice[i] === '{') { metti('op', i + 1); js(true); if (i < n) metti('op', i + 1) }
      else { let f = i; while (f < n && codice[f] !== '<' && codice[f] !== '{') f++; metti('testo', f) }
    }
  }
  js(false)
  annota(pezzi)
  return pezzi
}

// Aggiunge a ogni pezzo il collegamento utile: concetto, file importato o regola CSS.
function annota(pezzi) {
  const veri = pezzi.filter((p) => p.t !== 'spazio' && p.t !== 'com')
  veri.forEach((p, k) => {
    const prima = veri[k - 1], dopo = veri[k + 1]
    if (p.t === 'key') p.c = CONCETTO_PAROLA[p.v]
    else if (p.t === 'op') {
      p.c = CONCETTO_OP[p.v]
      const apre = p.v === '{' || p.v === '['
      if (apre && (prima?.v === 'const' || prima?.v === 'let')) p.c = 'js-destrutturazione'
      if (p.v === '{' && prima?.v === '(' && parametri(veri, k - 1)) p.c = 'js-destrutturazione'
    } else if (p.t === 'modello') p.c = 'js-template'
    else if (p.t === 'prop' && dopo?.v === '(' && METODI_ELENCO.has(p.v)) p.c = 'js-array'
    else if (p.t === 'prop' && p.v === 'then') p.c = 'js-asincrona'
    else if (p.t === 'prop' && prima?.v === '.' && veri[k - 2]?.v === 'stili') p.css = p.v
    else if (p.t === 'id') {
      if (HOOK.test(p.v)) p.c = 't-jsx'
      else if (p.v === 'fetch') p.c = 'js-asincrona'
      else if (p.v === 'JSON' || p.v === 'localStorage') p.c = 'js-json'
      else if (p.v === 'evento') p.c = 'js-eventi'
      if (dopo?.v === '(') p.t = 'fun'
    } else if (p.t === 'att' && /^on[A-Z]/.test(p.v)) p.c = 'js-eventi'
    else if (p.t === 'str' && (prima?.v === 'from' || prima?.v === 'import' || (prima?.v === '(' && veri[k - 2]?.v === 'import')) && /^['"]\.{1,2}\//.test(p.v)) p.file = p.v.slice(1, -1)
  })
}
// Vero se la parentesi in posizione k apre i parametri di una funzione.
function parametri(veri, k) {
  if (veri[k - 1]?.v === 'function' || veri[k - 2]?.v === 'function') return true
  let livello = 0
  for (let j = k; j < veri.length; j++) {
    if (veri[j].v === '(') livello++
    if (veri[j].v === ')' && --livello === 0) return veri[j + 1]?.v === '=>'
  }
  return false
}

const REGOLE = {
  css: [['com', /\/\*[\s\S]*?\*\//y], ['str', /'[^']*'|"[^"]*"/y], ['key', /@[\w-]+/y], ['num', /#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|deg|s|ms|fr)?/y], ['prop', /--?[\w-]+(?=\s*:)|[a-z-]+(?=\s*:\s)/y], ['comp', /\.[A-Za-z][\w-]*/y], ['fun', /[\w-]+(?=\()/y], ['id', /[\w-]+/y]],
  sql: [['com', /--[^\n]*/y], ['str', /'(?:[^']|'')*'/y], ['num', /\b\d+(?:\.\d+)?\b|\$\d+/y], ['id', /"[^"]*"/y], ['key', /\b(?:SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|COLUMN|INDEX|UNIQUE|PRIMARY|KEY|FOREIGN|REFERENCES|NOT|NULL|DEFAULT|CHECK|JOIN|LEFT|INNER|CROSS|RIGHT|FULL|ON|USING|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|AS|AND|OR|IN|IS|LIKE|ILIKE|BETWEEN|EXISTS|DISTINCT|UNION|ALL|EXCEPT|INTERSECT|CASE|WHEN|THEN|ELSE|END|WITH|RECURSIVE|RETURNING|CONFLICT|DO|NOTHING|BEGIN|COMMIT|ROLLBACK|ASC|DESC|NULLS|FIRST|LAST|IF|VIEW|OVER|PARTITION|CASCADE|GENERATED|ALWAYS|IDENTITY|INTEGER|TEXT|BOOLEAN|REAL|NUMERIC|DATE|TIMESTAMP|TIMESTAMPTZ|INTERVAL|CAST|EXPLAIN|QUERY|PLAN|PRAGMA|RENAME|TO|COLLATE|NOCASE|FILTER|STRICT|TRUE|FALSE|EXTRACT|JSONB|DATABASE|TYPE|ENUM|DOMAIN|MATERIALIZED|REFRESH|CONCURRENTLY|LATERAL|WINDOW|ROWS|RANGE|PRECEDING|FOLLOWING|CURRENT|ROW|UNBOUNDED|GRANT|REVOKE|ROLE|USER|PASSWORD|SCHEMA|EXTENSION|FUNCTION|PROCEDURE|TRIGGER|LANGUAGE|RETURNS|RETURN|DECLARE|EXECUTE|BEFORE|AFTER|EACH|FOR|LOCK|SKIP|LOCKED|VACUUM|ANALYZE|REINDEX|ATTACH|DETACH|VIRTUAL|STORED|WITHOUT|ROWID|REPLACE|GLOB|MATCH|ESCAPE|SERIAL|BIGINT|SMALLINT|VARCHAR|CHAR|UUID|BYTEA|BLOB|ANY|ARRAY|COMMENT|TEMPORARY|TEMP|EXCLUDED|USAGE|PRIVILEGES|OWNER|SAVEPOINT|RELEASE|SHOW|COPY|ISOLATION|LEVEL|TRANSACTION|SERIALIZABLE|SIMILAR|ROLLUP|CUBE|GROUPING|SETS|STATISTICS|POLICY|ENABLE|SECURITY|TABLESAMPLE|GIN|GIST|BTREE|RESTRICT|CONSTRAINT|DEFERRABLE|NATURAL|OUTER|FULL|MERGE|MATCHED)\b/iy], ['fun', /\w+(?=\()/y], ['id', /\w+/y]],
  html: [['com', /<!--[\s\S]*?-->/y], ['tag', /<\/?[\w!-]+|\/?>/y], ['att', /[\w-]+(?==)/y], ['str', /"[^"]*"/y], ['testo', /[^<>"=\s]+/y]],
  json: [['prop', /"[^"]*"(?=\s*:)/y], ['str', /"(?:[^"\\]|\\.)*"/y], ['num', /-?\d+(?:\.\d+)?|true|false|null/y]],
  testo: [['com', /^#.*$/my]],
}

export function pezzi(codice, lingua) {
  if (/^(js|jsx|mjs)$/.test(lingua)) return pezziJs(codice)
  if (/^tsx?$/.test(lingua)) return pezziJs(codice, true)
  const regole = REGOLE[lingua] ?? REGOLE.testo
  const usciti = []
  let i = 0, libero = ''
  esterno: while (i < codice.length) {
    for (const [t, r] of regole) {
      r.lastIndex = i
      const m = r.exec(codice)
      if (m && m[0]) {
        if (libero) usciti.push({ t: 'op', v: libero })
        libero = ''
        usciti.push({ t, v: m[0] })
        i += m[0].length
        continue esterno
      }
    }
    libero += codice[i++]
  }
  if (libero) usciti.push({ t: 'op', v: libero })
  return usciti
}

export const lingua = (nome) => {
  const est = nome.split('.').pop()
  return { js: 'js', jsx: 'jsx', mjs: 'js', ts: 'ts', tsx: 'tsx', css: 'css', html: 'html', svg: 'html', json: 'json', oxlintrc: 'json', sql: 'sql' }[est] ?? 'testo'
}

export const pulito = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Restituisce una riga HTML per ogni riga di codice.
export function righeHtml(codice, ling, collegamenti = true) {
  const righe = ['']
  for (const p of pezzi(codice, ling)) {
    p.v.split('\n').forEach((parte, k) => {
      if (k > 0) righe.push('')
      if (!parte) return
      const testo = pulito(parte)
      let h = testo
      if (p.t !== 'spazio') {
        const classe = `k-${p.t}`
        if (collegamenti && p.c) h = `<a class="${classe} via" href="#${p.c}" data-v="${testo}">${testo}</a>`
        else if (collegamenti && p.css) h = `<a class="${classe} via via-css" href="#" data-css="${testo}">${testo}</a>`
        else if (collegamenti && p.file) h = `<a class="${classe} via via-file" href="#" data-import="${pulito(p.file)}">${testo}</a>`
        else if (p.t !== 'op' && p.t !== 'id') h = `<span class="${classe}">${testo}</span>`
      }
      righe[righe.length - 1] += h
    })
  }
  return righe
}

export function concetti(codice, ling) {
  if (!/^jsx?$/.test(ling)) return []
  return [...new Set(pezziJs(codice).map((p) => p.c).filter((c) => c?.startsWith('js-')))]
}
