// Fetches the image assets that the app imports, for builds started from a
// source tree that does not carry the binaries (e.g. a direct upload to a
// host). In a normal git checkout every file is already present and this
// script does nothing.
import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const BASE =
  process.env.ASSET_BASE_URL ??
  'https://raw.githubusercontent.com/samyakb32-sys/LUNARC-automation/claude/new-repo-deploy-2wsp0v/agonagent/src/assets'

const FILES = [
  'hero-shopping.jpg',
  'products/backpack.jpg',
  'products/headphones.jpg',
  'products/keyboard.jpg',
  'products/lamp.jpg',
  'products/smartwatch.jpg',
  'products/sneakers.jpg',
  'products/speaker.jpg',
  'products/sunglasses.jpg',
]

const exists = async (p) => access(p).then(() => true, () => false)

for (const name of FILES) {
  const target = join('src/assets', name)
  if (await exists(target)) continue
  const res = await fetch(`${BASE}/${name}`)
  if (!res.ok) throw new Error(`${name}: ${res.status} ${res.statusText}`)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, Buffer.from(await res.arrayBuffer()))
  console.log(`fetched ${name}`)
}
