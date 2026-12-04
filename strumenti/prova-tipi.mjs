// Controlla con TypeScript le voci delle tabelle TS e TSX e gli esempi .tsx dei capitoli.
// Uso: node strumenti/prova-tipi.mjs
import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { radice } from './passi.mjs'

const qui = join(radice, 'strumenti', 'node_modules', '.prova-tipi')
rmSync(qui, { recursive: true, force: true })
mkdirSync(qui, { recursive: true })
const nomi = []
const metti = (nome, codice, ling) => {
  const file = `v${String(nomi.length).padStart(3, '0')}.${ling}`
  nomi.push(nome)
  // Ogni voce è un modulo a sé: i nomi di una non toccano quelli delle altre.
  writeFileSync(join(qui, file), `${codice}\nexport {}\n`)
}
for (const id of ['ts', 'tsx']) {
  const { tabelle } = await import(`../tabelle/${id}.mjs`)
  for (const [, righe, base] of tabelle) for (const [nome, , codice, o = {}] of righe)
    if (!(o.ling && o.ling !== id) && !(o.fermo ?? base?.fermo)) metti(`${id}: ${nome}`, codice, id)
}
for (const f of readdirSync(join(radice, 'capitoli')))
  for (const [, ling, codice] of readFileSync(join(radice, 'capitoli', f), 'utf8').replace(/\r\n/g, '\n').matchAll(/^```(tsx?) viva[^\n]*\n([\s\S]*?)\n```$/gm)) metti(f, codice, ling)

writeFileSync(join(qui, 'tsconfig.json'), JSON.stringify({
  compilerOptions: { target: 'ESNext', module: 'ESNext', moduleResolution: 'bundler', lib: ['ESNext', 'DOM', 'DOM.Iterable'], jsx: 'react-jsx', strict: true, noEmit: true, skipLibCheck: true, types: ['react', 'react-dom'] },
  include: ['*'],
}))
const r = spawnSync(process.execPath, [join(radice, 'strumenti', 'node_modules', 'typescript', 'bin', 'tsc'), '-p', qui, '--pretty', 'false'], { encoding: 'utf8' })
const testo = (r.stdout + r.stderr).replace(/^.*?v(\d{3})\.tsx?\((\d+),\d+\)/gm, (_, n, riga) => `${nomi[Number(n)]}, riga ${riga}`)
const errori = testo.split('\n').filter((x) => /error TS/.test(x)).length
console.log(testo.trim())
console.log(`${nomi.length} esempi controllati, ${errori} errori`)
process.exitCode = errori || r.status ? 1 : 0
