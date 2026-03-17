export type Noun2 = {
  text: string;
  gender: "m" | "f" | "none";
  allowedPrepositions: string[];
  colorSeed: {
    primary: number;
    secondary: number;
    tertiary: number;
  };
};

export const noun2: Noun2[] = [
  { text: "Cidade", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 8, tertiary: 3 } },
  { text: "Mar", gender: "m", allowedPrepositions: ["de", "em", "sobre"], colorSeed: { primary: 2, secondary: 1, tertiary: 0 } },
  { text: "Floresta", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 6, tertiary: 4 } },
  { text: "Céu", gender: "m", allowedPrepositions: ["de", "em", "sobre"], colorSeed: { primary: 0, secondary: 3, tertiary: 9 } },
  { text: "Noite", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 7, tertiary: 1 } },
  { text: "Serra", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 2, tertiary: 5 } },
  { text: "Campo", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 4, tertiary: 2 } },
  { text: "Horizonte", gender: "m", allowedPrepositions: ["de", "em", "sobre"], colorSeed: { primary: 2, secondary: 5, tertiary: 8 } },
  { text: "Aurora", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 6, tertiary: 0 } },
  { text: "Luar", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 1, tertiary: 7 } },
  { text: "Estrela", gender: "f", allowedPrepositions: ["de", "em", "sobre"], colorSeed: { primary: 2, secondary: 9, tertiary: 4 } },
  { text: "Brisa", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 2, tertiary: 6 } },
  { text: "Chuva", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 3, tertiary: 1 } },
  { text: "Luz", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 0, tertiary: 5 } },
  { text: "Sombra", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 4, tertiary: 9 } },
  { text: "Destino", gender: "m", allowedPrepositions: ["de"], colorSeed: { primary: 0, secondary: 7, tertiary: 3 } },
  { text: "Encanto", gender: "m", allowedPrepositions: ["de"], colorSeed: { primary: 2, secondary: 8, tertiary: 2 } },
  { text: "Mistério", gender: "m", allowedPrepositions: ["de"], colorSeed: { primary: 1, secondary: 9, tertiary: 8 } },
  { text: "Magia", gender: "f", allowedPrepositions: ["de"], colorSeed: { primary: 0, secondary: 1, tertiary: 4 } },
  { text: "Silêncio", gender: "m", allowedPrepositions: ["de"], colorSeed: { primary: 2, secondary: 2, tertiary: 7 } },
  { text: "Flor do Campo", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 5, tertiary: 0 } },
  { text: "Luz da Manhã", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 3, tertiary: 5 } },
  { text: "Chuva de Verão", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 6, tertiary: 9 } },
  { text: "Estrela do Norte", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 0, tertiary: 1 } },
  { text: "Brisa da Serra", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 9, tertiary: 7 } },
  { text: "Sombra da Noite", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 4, tertiary: 4 } },
  { text: "Magia da Lua", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 2, tertiary: 2 } },
  { text: "Mistério do Mar", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 8, tertiary: 6 } },
  { text: "Encanto da Cidade", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 1, tertiary: 3 } },
  { text: "Destino do Amor", gender: "m", allowedPrepositions: ["de"], colorSeed: { primary: 1, secondary: 6, tertiary: 6 } },
  { text: "Alma da Noite", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 5, tertiary: 8 } },
  { text: "Sonho de Verão", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 3, tertiary: 0 } },
  { text: "Segredo da Floresta", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 7, tertiary: 5 } },
  { text: "Chama do Sol", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 9, tertiary: 2 } },
  { text: "Neblina da Serra", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 4, tertiary: 1 } },
  { text: "Eclipse da Lua", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 1, tertiary: 9 } },
  { text: "Tempestade de Inverno", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 2, tertiary: 3 } },
  { text: "Brilho do Horizonte", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 0, tertiary: 2 } },
  { text: "Rua Antiga", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 3, tertiary: 7 } },
  { text: "Jardim Secreto", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 5, tertiary: 1 } },
  { text: "Rio Antigo", gender: "m", allowedPrepositions: ["de", "em"], colorSeed: { primary: 0, secondary: 6, tertiary: 4 } },
  { text: "Estação Central", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 8, tertiary: 8 } },
  { text: "Praia Deserta", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 1, tertiary: 6 } },
  { text: "Porta de Ferro", gender: "f", allowedPrepositions: ["de"], colorSeed: { primary: 0, secondary: 9, tertiary: 0 } },
  { text: "Vidro Azul", gender: "m", allowedPrepositions: ["de"], colorSeed: { primary: 1, secondary: 2, tertiary: 9 } },
  { text: "Flor Vermelha", gender: "f", allowedPrepositions: ["de"], colorSeed: { primary: 2, secondary: 7, tertiary: 4 } },
  { text: "Pedra Branca", gender: "f", allowedPrepositions: ["de"], colorSeed: { primary: 0, secondary: 1, tertiary: 3 } },
  { text: "Rua da Praia", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 1, secondary: 4, tertiary: 5 } },
  { text: "Praça da Lua", gender: "f", allowedPrepositions: ["de", "em"], colorSeed: { primary: 2, secondary: 0, tertiary: 7 } }
];
