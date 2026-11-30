/** İletişim formundan gelen mesajlar. Demo olduğu için e-posta gitmez, yerel dosyaya yazılır. */
import { appendFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import type { ContactForm } from '../shared/utils/contact'

/** Kişisel bilgi içerdiği için repoya girmeyen .data klasöründe durur. Testler başka dosya kullanır. */
const messagesFile = () => process.env.MESSAGES_FILE ?? join(import.meta.dirname, '../.data/messages.jsonl')

/** İstek gövdesi güvenilmezdir: yalnızca beklenen alanlar, yalnızca metinse alınır. */
export function parseContact(body: unknown): ContactForm {
  const source = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>
  const text = (key: string) => (typeof source[key] === 'string' ? source[key].trim() : '')
  return { name: text('name'), email: text('email'), topic: text('topic'), message: text('message') }
}

export async function saveMessage(form: ContactForm): Promise<void> {
  const file = messagesFile()
  await mkdir(dirname(file), { recursive: true })
  await appendFile(file, JSON.stringify({ ...form, receivedAt: new Date().toISOString() }) + '\n')
}
