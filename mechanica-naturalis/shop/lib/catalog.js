// Priser i EUR-cent inkl. moms. Leverandør-SKU'er skal verificeres mod Prodigi-katalog.
export const SIZES = {
  'A4':    { label: '21×30 cm', price: 1700, framePrice: 3500, sku: 'GLOBAL-HPR-A4',  frameSku: 'GLOBAL-CFPM-A4' },
  '30x40': { label: '30×40 cm', price: 2900, framePrice: 3900, sku: 'GLOBAL-HPR-12X16', frameSku: 'GLOBAL-CFPM-12X16' },
  '50x70': { label: '50×70 cm', price: 4900, framePrice: 5900, sku: 'GLOBAL-HPR-20X28', frameSku: 'GLOBAL-CFPM-20X28' },
};
export const FRAMES = ['none', 'black', 'oak', 'white'];

export const PRODUCTS = [
  { slug: 'scarabaeus-horologius', title: 'Scarabaeus Horologius', series: 'Insecta Automata',
    blurb: 'A scarab beetle whose carapace opens onto a brass escapement.', image: '/img/scarabaeus-horologius.jpg' },
  { slug: 'libellula-mechanica', title: 'Libellula Mechanica', series: 'Insecta Automata',
    blurb: 'A dragonfly with spring-steel wings and a mainspring thorax.', image: '/img/libellula-mechanica.jpg' },
  { slug: 'papilio-automaton', title: 'Papilio Automaton', series: 'Insecta Automata',
    blurb: 'A swallowtail rendered in etched brass and copper gears.', image: '/img/papilio-automaton.jpg' },
];

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);

export function priceFor(size, frame) {
  const s = SIZES[size];
  if (!s || !FRAMES.includes(frame)) return null;
  return frame === 'none' ? s.price : s.price + s.framePrice;
}
