/**
 * Renk adı -> ekranda gösterilecek ton.
 * Kumaş kapaklı ürünlerin tonları kendi fotoğraflarından ölçüldü,
 * fotoğrafı renk vermeyen kalemlerinki elle seçildi.
 */
const COLOR_HEX: Record<string, string> = {
  // Kumaş kapaklar
  'Espresso': '#291e16',
  'Hunter Green': '#20413a',
  'Lavender Gray': '#b8b1bf',
  'Oxford Blue': '#141f2b',
  'Chambray Blue': '#8aa9b5',
  'Natural Linen': '#dbd2c5',
  'Fern Green': '#506350',
  'Dove Gray': '#a6a9a6',
  'Charcoal Gray': '#3a3736',
  'Blossom Pink': '#f5babb',
  'Matcha': '#b5c698',
  'Cobalt Yellow': '#d4ae4f',
  'Mineral Green': '#bfd4c6',
  'Sage Green': '#a5a992',
  // Kalemler ve aksesuarlar
  'Black': '#222222',
  'White': '#fcfcfc',
  'Gray': '#8b8b8b',
  'Mild Gray': '#b9b9b7',
  'Dark Gray': '#5f646c',
  'Cool Gray': '#a9adb0',
  'Red': '#b3282d',
  'Burgundy': '#7d2f38',
  'Reddish Brown': '#7f4b46',
  'Brown': '#73605e',
  'Sepia': '#7a5c48',
  'Coral Pink': '#f08c84',
  'Baby Pink': '#f6c9cf',
  'Peach': '#f8cfc0',
  'Apricot': '#f7b98b',
  'Marigold': '#f2a93b',
  'Lemon Yellow': '#f3e36b',
  'Yellow': '#f0d74a',
  'Gold': '#baa262',
  'Natural': '#d9b48a',
  'Ivory': '#d8cdc4',
  'Green': '#3f7f63',
  'Mild Green': '#a9cfa4',
  'Olive Green': '#6e8257',
  'Blue': '#2f55a4',
  'Deep Blue': '#2f5673',
  'Dark Blue': '#3d5a86',
  'Navy': '#0d0c2e',
  'Pale Blue': '#c5e4ea',
  'Violet': '#8f78b3',
  'Wisteria': '#b1a4c9',
}

export function hasColorHex(name: string): boolean {
  return name in COLOR_HEX
}

export function colorHex(name: string): string {
  return COLOR_HEX[name] ?? '#cccccc'
}
