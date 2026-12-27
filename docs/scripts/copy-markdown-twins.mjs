import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = fileURLToPath(new URL('../.output/public', import.meta.url))
const raw = join(out, 'raw')

const copies = [['docs.md', 'docs.md']]

const rawDocs = join(raw, 'docs')
if (existsSync(rawDocs)) {
  for (const file of readdirSync(rawDocs)) {
    if (file.endsWith('.md')) {
      copies.push([`docs/${file}`, `docs/${file}`])
    }
  }
}

for (const [from, to] of copies) {
  const source = join(raw, from)
  const target = join(out, to)
  if (!existsSync(source)) {
    throw new Error(`Missing raw markdown file: ${source}`)
  }
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(source, target)
}
