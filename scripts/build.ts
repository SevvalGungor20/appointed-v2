/**
 * Üretim derlemesi. Ana sayfa derleme sırasında üretildiği (SSG) ve ürünleri API'den
 * aldığı için derleme boyunca Express de açık olmalıdır.
 */
import { spawn } from 'node:child_process'
import { app } from '../api/app'

const server = app.listen(4000, '127.0.0.1')
server.on('error', (error: NodeJS.ErrnoException) => {
  // Geliştirme sunucusu zaten açıksa onun API'si kullanılır
  if (error.code !== 'EADDRINUSE') throw error
})

const build = spawn(process.execPath, ['node_modules/nuxt/bin/nuxt.mjs', 'build'], { stdio: 'inherit' })
build.on('exit', (code) => process.exit(code ?? 1))
