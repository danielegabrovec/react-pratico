// Cita i componenti di altri autori che finiscono dentro manuale.html, con le loro licenze.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const NOMI = { MIT: 'MIT', 'OFL-1.1': 'SIL Open Font License 1.1', 'Apache-2.0': 'Apache 2.0' }
const INIZIO = { MIT: 'Permission is hereby granted', 'OFL-1.1': 'This Font Software is licensed', 'Apache-2.0': 'Apache License' }

// I pacchetti che esbuild ha messo davvero nel risultato.
export function pacchettiUsati(costruzioni) {
  const nomi = new Set()
  for (const { metafile } of costruzioni)
    for (const uscita of Object.values(metafile.outputs))
      for (const [file, { bytesInOutput }] of Object.entries(uscita.inputs)) {
        const nome = /.*node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(file)?.[1]
        if (nome && bytesInOutput) nomi.add(nome)
      }
  return [...nomi].sort()
}

export function licenze(moduli, nomi) {
  const gruppi = {}
  for (const nome of nomi) {
    const cartella = join(moduli, nome)
    const { license, version } = JSON.parse(readFileSync(join(cartella, 'package.json'), 'utf8'))
    const file = readdirSync(cartella).find((f) => /^licen[cs]e/i.test(f))
    if (!file || !INIZIO[license]) throw new Error(`${nome}: licenza da controllare a mano (${license})`)
    const testo = readFileSync(join(cartella, file), 'utf8').replace(/\r\n/g, '\n')
    const taglio = testo.indexOf(INIZIO[license])
    if (taglio < 0) throw new Error(`${nome}: testo della licenza non riconosciuto`)
    const autori = testo.slice(0, taglio).split('\n').map((r) => r.trim()).filter((r) => r && !/^(the )?mit license/i.test(r))
    const g = (gruppi[license] ??= { testo: testo.slice(taglio).trim(), voci: [] })
    g.voci.push(`- **${nome}** ${version}${autori.length ? `  \n  ${autori.join('  \n  ')}` : ''}`)
  }
  // I file di partenza della rubrica vengono dal modello React di Vite.
  gruppi.MIT.voci.push('- **create-vite**, modello React (file di partenza dei progetti)  \n  Copyright (c) 2019-present, VoidZero Inc. and Vite contributors')
  return `# Componenti di altri autori

Il libro contiene i componenti elencati qui sotto. Ognuno resta dei suoi autori e conserva la sua licenza.

React è un marchio di Meta Platforms, Inc. Questo libro è indipendente e non è collegato a Meta.

${Object.entries(gruppi).map(([id, g]) => `## ${NOMI[id]}\n\n${g.voci.join('\n')}\n\n\`\`\`testo\n${g.testo}\n\`\`\``).join('\n\n')}
`
}
