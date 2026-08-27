// Bootstraps this app's source into the current directory from the GitHub
// branch it lives on.
//
// Used by hosts that deploy from a direct file upload instead of a linked git
// repository: the uploaded shell runs this as its install step, so the build
// always uses the committed source rather than a drifting copy — including the
// shell's own placeholder package.json, which the extracted one replaces.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const REPO = process.env.SOURCE_REPO ?? 'samyakb32-sys/LUNARC-automation'
const REF = process.env.SOURCE_REF ?? 'claude/new-repo-deploy-2wsp0v'
const DIR = process.env.SOURCE_DIR ?? 'agonagent'

const url = `https://codeload.github.com/${REPO}/tar.gz/refs/heads/${REF}`
console.log(`bootstrap: ${REPO}@${REF}/${DIR}`)

const res = await fetch(url)
if (!res.ok) throw new Error(`${url}: ${res.status} ${res.statusText}`)

const archive = join(mkdtempSync(join(tmpdir(), 'src-')), 'source.tar.gz')
writeFileSync(archive, Buffer.from(await res.arrayBuffer()))

execFileSync(
  'tar',
  ['xzf', archive, '--strip-components=2', '--wildcards', `*/${DIR}/*`],
  { stdio: 'inherit' },
)
console.log('bootstrap: source extracted')
