import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/** api/data içindeki bir JSON dosyasını okur. Dosyalar açılışta bir kez okunur, biçimlerini testler denetler. */
export function readData<T>(file: string): T {
  return JSON.parse(readFileSync(join(import.meta.dirname, 'data', file), 'utf8')) as T
}
