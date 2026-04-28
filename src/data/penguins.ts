export type PenguinSpecies = {
  id: string;
  name: string;
  scientific: string;
  size: "small" | "medium" | "large";
  heightCm: [number, number];
  weightKg: [number, number];
  beak: "short-stout" | "long-slender" | "medium-orange" | "medium-black";
  flipper: "short" | "medium" | "long";
  pattern: "white-belly-black-back" | "chinstrap" | "white-eye-patch" | "orange-neck-patch";
  habitat: string;
  funFact: string;
  emoji: string;
};

export const PENGUINS: PenguinSpecies[] = [
  {
    id: "emperor",
    name: "Emperor",
    scientific: "Aptenodytes forsteri",
    size: "large",
    heightCm: [110, 130],
    weightKg: [22, 45],
    beak: "long-slender",
    flipper: "long",
    pattern: "orange-neck-patch",
    habitat: "Antarctic ice shelves",
    funFact: "The largest of all penguins; can dive over 500m deep.",
    emoji: "🐧",
  },
  {
    id: "king",
    name: "King",
    scientific: "Aptenodytes patagonicus",
    size: "large",
    heightCm: [70, 100],
    weightKg: [9, 17],
    beak: "long-slender",
    flipper: "long",
    pattern: "orange-neck-patch",
    habitat: "Sub-Antarctic islands",
    funFact: "Has vivid orange ear patches and a slender body.",
    emoji: "👑",
  },
  {
    id: "adelie",
    name: "Adelie",
    scientific: "Pygoscelis adeliae",
    size: "medium",
    heightCm: [60, 75],
    weightKg: [3, 6],
    beak: "short-stout",
    flipper: "medium",
    pattern: "white-belly-black-back",
    habitat: "Antarctic coast",
    funFact: "Recognizable by the white ring around their eyes.",
    emoji: "🐧",
  },
  {
    id: "chinstrap",
    name: "Chinstrap",
    scientific: "Pygoscelis antarcticus",
    size: "medium",
    heightCm: [68, 76],
    weightKg: [3, 5],
    beak: "medium-black",
    flipper: "medium",
    pattern: "chinstrap",
    habitat: "Antarctic Peninsula islands",
    funFact: "Named for the thin black band under the chin.",
    emoji: "🎩",
  },
  {
    id: "gentoo",
    name: "Gentoo",
    scientific: "Pygoscelis papua",
    size: "medium",
    heightCm: [70, 90],
    weightKg: [4.5, 8.5],
    beak: "medium-orange",
    flipper: "long",
    pattern: "white-eye-patch",
    habitat: "Sub-Antarctic islands",
    funFact: "Fastest swimming penguin — up to 36 km/h.",
    emoji: "⚡",
  },
  {
    id: "rockhopper",
    name: "Rockhopper",
    scientific: "Eudyptes chrysocome",
    size: "small",
    heightCm: [45, 58],
    weightKg: [2, 4],
    beak: "short-stout",
    flipper: "short",
    pattern: "white-belly-black-back",
    habitat: "Sub-Antarctic rocky shores",
    funFact: "Famous for its spiky yellow crest feathers.",
    emoji: "🎸",
  },
];

export type Traits = {
  size?: PenguinSpecies["size"];
  beak?: PenguinSpecies["beak"];
  flipper?: PenguinSpecies["flipper"];
  pattern?: PenguinSpecies["pattern"];
};

export function classifyByTraits(traits: Traits) {
  const keys: (keyof Traits)[] = ["size", "beak", "flipper", "pattern"];
  const selected = keys.filter((k) => traits[k]);
  if (selected.length === 0) return [];
  return PENGUINS.map((p) => {
    const matches = selected.filter((k) => (p as any)[k] === traits[k]).length;
    return { penguin: p, score: matches / selected.length };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function mockClassifyImage(fileName: string) {
  // Deterministic mock based on filename hash → produces consistent demo results
  let hash = 0;
  for (let i = 0; i < fileName.length; i++) hash = (hash * 31 + fileName.charCodeAt(i)) >>> 0;
  const shuffled = [...PENGUINS].sort((a, b) => {
    const ha = (hash + a.id.charCodeAt(0) * 7) % 1000;
    const hb = (hash + b.id.charCodeAt(0) * 7) % 1000;
    return ha - hb;
  });
  const top = shuffled.slice(0, 3);
  const raw = [0.55 + ((hash % 30) / 100), 0.25, 0.12];
  const sum = raw.reduce((a, b) => a + b, 0);
  return top.map((p, i) => ({ penguin: p, confidence: raw[i] / sum }));
}
