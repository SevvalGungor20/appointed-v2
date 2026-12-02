/** "2026-12-25T10:00:00Z" -> "Dec 25, 2026" */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { dateStyle: 'medium' })
}
