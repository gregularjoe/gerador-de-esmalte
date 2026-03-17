export type Preposition = {
  base: string;
  forms: {
    m: string;
    f: string;
    none: string;
  };
  finish: "glossy" | "matte" | "shimmer";
};

export const prepositions: Preposition[] = [
  {
    base: "de",
    forms: { m: "do", f: "da", none: "de" },
    finish: "glossy"
  },
  {
    base: "em",
    forms: { m: "no", f: "na", none: "em" },
    finish: "matte"
  },
  {
    base: "com",
    forms: { m: "com o", f: "com a", none: "com" },
    finish: "shimmer"
  },
  {
    base: "sobre",
    forms: { m: "sobre o", f: "sobre a", none: "sobre" },
    finish: "glossy"
  },
  {
    base: "para",
    forms: { m: "para o", f: "para a", none: "para" },
    finish: "matte"
  },
  {
    base: "entre",
    forms: { m: "entre o", f: "entre a", none: "entre" },
    finish: "shimmer"
  }
];
