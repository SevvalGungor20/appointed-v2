import type { CartLine } from '#shared/types/cart'

/** Sepet satırının açıklaması, ör. ['Espresso', 'Lined', 'Monogram: ABC'] */
export function lineDetails(line: CartLine): string[] {
  const options = line.options.filter((o) => o !== MONOGRAM_VALUE)
  return line.monogram ? [...options, `Monogram: ${line.monogram}`] : options
}
