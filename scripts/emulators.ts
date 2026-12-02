/**
 * Firebase emülatörünü başlatır (Java gerekir). "demo-" ile başlayan proje adı
 * sayesinde gerçek Firebase'e hiç bağlanmaz.
 *
 * Windows kullanıcı adında Türkçe harf varsa Java geçici klasörü kullanamıyor ve emülatör
 * açılmıyor; bu yüzden ona proje içinde bir klasör gösterilir.
 */
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const temp = join(import.meta.dirname, '..', '.firebase')
mkdirSync(temp, { recursive: true })

const [command = 'emulators:start', ...rest] = process.argv.slice(2)
const child = spawn(
  process.execPath,
  ['node_modules/firebase-tools/lib/bin/firebase.js', command, '--project', 'demo-appointed', '--only', 'auth,firestore', ...rest],
  {
    stdio: 'inherit',
    env: { ...process.env, JAVA_TOOL_OPTIONS: `-Djdk.net.unixdomain.tmpdir="${temp}"` },
  },
)
child.on('exit', (code) => process.exit(code ?? 1))
