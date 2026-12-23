/**
 * The flowers this website has a cut-out picture of. The owner's month lists (Website → What's in season) are plain
 * names; a name that matches one of these is drawn, any other name is printed without a picture.
 *   photo   its files in public/photos (PHOTOS.md)
 *   h       the stem's true length next to the longest one, so every flower keeps one scale
 *   foot    where the stem crosses the shelf, as a share of the picture's width (measured on the picture)
 *   colour  its line on the year chart (read on the dark green)
 *   bare    a slim lower stem: it may pass in front of the month's letters without hiding one
 */
export interface Flower {
  photo: string;
  h: number;
  foot: number;
  colour: string;
  bare?: true;
}

export const FLOWERS: Readonly<Record<string, Flower>> = {
  Hydrangea: { photo: 'hydrangea', h: 0.93, foot: 0.49, colour: '#a9b4ee' },
  Peony: { photo: 'peony', h: 0.95, foot: 0.56, colour: '#f2b3c8' },
  'Christmas lily': { photo: 'christmas-lily', h: 0.99, foot: 0.45, colour: '#fbf6e6', bare: true },
  Delphinium: { photo: 'delphinium', h: 1, foot: 0.45, colour: '#9a93f5', bare: true },
  'Garden rose': { photo: 'garden-rose', h: 0.97, foot: 0.36, colour: '#f7ab83' },
  Foxglove: { photo: 'foxglove', h: 1, foot: 0.43, colour: '#e58fbd', bare: true },
  Sunflower: { photo: 'sunflower', h: 0.99, foot: 0.44, colour: '#f6b21c' },
  'Kangaroo paw': { photo: 'kangaroo-paw', h: 1, foot: 0.43, colour: '#ef6a63', bare: true },
  Dahlia: { photo: 'dahlia', h: 0.97, foot: 0.36, colour: '#e0587c' },
  Zinnia: { photo: 'zinnia', h: 0.98, foot: 0.46, colour: '#ff7a3c' },
  'Red flowering gum': { photo: 'flowering-gum', h: 0.99, foot: 0.42, colour: '#ff6a5c' },
  Tuberose: { photo: 'tuberose', h: 0.99, foot: 0.44, colour: '#f3ead2', bare: true },
  Chrysanthemum: { photo: 'chrysanthemum', h: 0.97, foot: 0.51, colour: '#e8813f' },
  Nerine: { photo: 'nerine', h: 1, foot: 0.47, colour: '#ff83b2', bare: true },
  'Oak leaf': { photo: 'oak', h: 1, foot: 0.41, colour: '#d9913a', bare: true },
  Rosehip: { photo: 'rosehip', h: 1, foot: 0.33, colour: '#f27a4b', bare: true },
  'King protea': { photo: 'protea', h: 0.99, foot: 0.38, colour: '#eab0ae' },
  Banksia: { photo: 'banksia', h: 0.99, foot: 0.36, colour: '#ee8a34' },
  Hellebore: { photo: 'hellebore', h: 1, foot: 0.43, colour: '#cf98ab' },
  Jonquil: { photo: 'jonquil', h: 1, foot: 0.43, colour: '#fff3b8', bare: true },
  Wattle: { photo: 'wattle', h: 1, foot: 0.25, colour: '#f7cf27' },
  Magnolia: { photo: 'magnolia', h: 1, foot: 0.42, colour: '#eeb7d6', bare: true },
  Anemone: { photo: 'anemone', h: 0.93, foot: 0.44, colour: '#a698f4' },
  'Iceland poppy': { photo: 'poppy', h: 1, foot: 0.43, colour: '#ff8b3a', bare: true },
  Tulip: { photo: 'tulip', h: 0.98, foot: 0.47, colour: '#c98adf' },
  Ranunculus: { photo: 'ranunculus', h: 0.99, foot: 0.55, colour: '#f9b08c' },
  Waratah: { photo: 'waratah', h: 0.99, foot: 0.52, colour: '#f2566d' },
  'Sweet pea': { photo: 'sweet-pea', h: 1, foot: 0.5, colour: '#d3b2ea', bare: true },
  'Silver dollar gum': { photo: 'silver-gum', h: 1, foot: 0.5, colour: '#b5c6c1' },
  'Plum blossom': { photo: 'blossom', h: 0.99, foot: 0.47, colour: '#f7c6d6', bare: true },
  Lilac: { photo: 'lilac', h: 0.99, foot: 0.45, colour: '#cf9bdc' },
  'Queen Anne’s lace': { photo: 'queen-annes-lace', h: 0.99, foot: 0.54, colour: '#ecebd8', bare: true },
};
