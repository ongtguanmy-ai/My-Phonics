// What the game teaches. Add sounds and words here.
// The order is the one Read Write Inc. Phonics uses, so the game matches school.
// Next in that order: g o c k u b f e l h r j v y w z x, then sh th ch qu ng nk.
export const LETTERS = ['m', 'a', 's', 'd', 't', 'i', 'n', 'p'];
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
};
export const firstOf = (word) => LETTERS.find((l) => STARTS[l].includes(word));

// Never shown side by side: a child could fairly call one by the other's name.
export const TOO_ALIKE = [['ant', 'insect'], ['net', 'nest'], ['pin', 'arrow'], ['mat', 'map'], ['sad', 'dad']];

// Words made only of the sounds above, for blending by ear and with letters.
// The first three need only m a s d t.
export const BLENDS = ['mat', 'sad', 'dad', 'sit', 'map', 'tap', 'pan', 'pin', 'tin', 'nap'];

export const RHYMES = [['cat', 'hat'], ['dog', 'frog'], ['pan', 'van'], ['moon', 'spoon'], ['sock', 'clock'], ['pin', 'tin']];

export const STICKERS = [...new Set([...LETTERS.flatMap((l) => STARTS[l]), ...BLENDS, ...RHYMES.flat()])];

export const SHOP = [
  { id: 'scarf', cost: 2, name: 'Scarf' },
  { id: 'hat', cost: 3, name: 'Bobble hat' },
  { id: 'boots', cost: 4, name: 'Wellies' },
  { id: 'crown', cost: 5, name: 'Flower crown' },
  { id: 'blanket', cost: 6, name: 'Star blanket' },
];
// Only one thing fits on her head at a time.
export const ON_HEAD = ['hat', 'crown'];
