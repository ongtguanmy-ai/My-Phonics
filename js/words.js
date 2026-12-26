// What the game teaches. Add sounds and words here.
// The order is the one Read Write Inc. Phonics uses, so the game matches school. This is all of Set 1.
export const LETTERS = ['m', 'a', 's', 'd', 't', 'i', 'n', 'p', 'g', 'o', 'c', 'k', 'u', 'b', 'f', 'e',
  'l', 'h', 'r', 'j', 'v', 'y', 'w', 'z', 'x', 'sh', 'th', 'ch', 'qu', 'ng', 'nk'];
export const FIRST_CHECK = LETTERS.slice(0, 8); // the listening check stays short
export const PATCH = 8; // beds in one part of the garden
export const TAKES = 4; // recordings to choose from for each letter sound

// Pictures for "starts with". The first sound has to be the plain letter sound.
export const STARTS = {
  m: ['mountain', 'moon', 'mouse'],
  a: ['apple', 'ant', 'arrow'],
  s: ['snake', 'sun', 'sock', 'soap'],
  d: ['dinosaur', 'dog', 'duck'],
  t: ['tent', 'tap', 'tin'],
  i: ['insect', 'igloo', 'ink'],
  n: ['net', 'nest', 'nut'],
  p: ['pig', 'pan', 'pin'],
  g: ['goat', 'gate'],
  o: ['octopus', 'orange'],
  c: ['cat', 'cup', 'car'],
  k: ['key', 'king', 'kite'],
  u: ['umbrella', 'underpants'],
  b: ['ball', 'bus', 'bed', 'box', 'bag'],
  f: ['fish', 'fox', 'frog', 'fan'],
  e: ['egg', 'elephant', 'envelope'],
  l: ['leaf', 'lion', 'log'],
  h: ['hat', 'hen', 'house'],
  r: ['rocket', 'ring', 'rainbow'],
  j: ['jam', 'jug', 'jet'],
  v: ['van', 'volcano'],
  y: ['yoyo', 'yak'],
  w: ['web', 'worm'],
  z: ['zebra', 'zip'],
  sh: ['ship', 'shoe', 'shell'],
  th: ['thumb', 'three'],
  ch: ['cheese', 'chick', 'chips'],
  qu: ['queen', 'quilt'],
};
// These sounds come at the end of words.
export const ENDS = { x: ['fox', 'box', 'six'], ng: ['ring', 'king'], nk: ['ink', 'sink'] };
export const wordsFor = (l) => STARTS[l] ?? ENDS[l];

// "ship" is three sounds: sh, i, p.
export const soundsIn = (word) => word.match(/sh|th|ch|qu|ng|nk|./g);

// Sounds never put side by side in a question: the same sound, or too close for small ears.
const CLOSE = [['c', 'k'], ['f', 'th'], ['v', 'th'], ['s', 'sh'], ['s', 'z'], ['ch', 'sh'], ['ch', 'j'], ['n', 'ng'], ['ng', 'nk'], ['k', 'x'], ['c', 'x'], ['k', 'nk'], ['c', 'nk'], ['n', 'nk'], ['c', 'qu'], ['k', 'qu'], ['s', 'x']];
export const close = (a, b) => a === b || CLOSE.some((p) => p.includes(a) && p.includes(b));

// Never shown side by side: a child could fairly call one by the other's name.
export const TOO_ALIKE = [['ant', 'insect'], ['net', 'nest'], ['pin', 'arrow'], ['mat', 'map'], ['sad', 'dad'], ['sad', 'sit'], ['sad', 'nap'], ['dad', 'king'], ['ink', 'jam'],
  ['hen', 'chick'], ['hen', 'duck'], ['chick', 'duck'], ['king', 'queen'], ['bed', 'nap'], ['bed', 'quilt'], ['mat', 'quilt'], ['bus', 'van'], ['car', 'van'], ['bus', 'car'],
  ['worm', 'snake'], ['goat', 'yak'], ['goat', 'zebra'], ['yak', 'zebra'], ['house', 'igloo'], ['house', 'tent'], ['net', 'web'], ['fox', 'dog'], ['fox', 'cat'], ['cup', 'jug'],
  ['pen', 'pin'], ['six', 'three'], ['jet', 'rocket'], ['moth', 'insect'], ['moth', 'ant'], ['tap', 'sink'], ['sock', 'shoe'], ['jam', 'tin'], ['orange', 'ball'], ['ship', 'jet'], ['umbrella', 'tent']];

// Words made only of the sounds above, for blending by ear and with letters.
// The first three need only m a s d t.
export const BLENDS = ['mat', 'sad', 'dad', 'sit', 'map', 'tap', 'pan', 'pin', 'tin', 'nap',
  'pig', 'dog', 'cat', 'cup', 'nut', 'sun', 'bus', 'bag', 'bed', 'fan', 'net', 'pen', 'log', 'hat', 'hen',
  'jam', 'jug', 'jet', 'van', 'yak', 'web', 'zip', 'fox', 'box', 'six', 'ship', 'fish', 'moth', 'ring', 'king', 'ink', 'sink',
  'tent', 'nest', 'frog', 'chips', 'quilt'];
export const LONG_FROM = 20; // sounds met before words with four sounds come in

export const RHYMES = [['cat', 'hat'], ['dog', 'frog'], ['pan', 'van'], ['moon', 'spoon'], ['sock', 'clock'], ['pin', 'tin'],
  ['fox', 'box'], ['king', 'ring'], ['hen', 'pen'], ['mouse', 'house'], ['jet', 'net'], ['ink', 'sink']];

export const STICKERS = [...new Set([...LETTERS.flatMap(wordsFor), ...BLENDS, ...RHYMES.flat()])];

export const SHOP = [
  { id: 'scarf', cost: 2, name: 'Scarf' },
  { id: 'hat', cost: 3, name: 'Bobble hat' },
  { id: 'boots', cost: 4, name: 'Snow boots' },
  { id: 'crown', cost: 5, name: 'Flower crown' },
  { id: 'blanket', cost: 6, name: 'Star blanket' },
];
// Only one thing fits on her head at a time.
export const ON_HEAD = ['hat', 'crown'];
