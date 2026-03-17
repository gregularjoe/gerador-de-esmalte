export type Noun1 = {
  text: string;
  gender: "m" | "f" | "none";
  colorSeed: {
    primary: number;
    secondary: number;
    tertiary: number;
  };
};

export const noun1: Noun1[] = [
  { text: "Aurora", gender: "f", colorSeed: { primary: 0, secondary: 9, tertiary: 2 } },
  { text: "Sombra", gender: "f", colorSeed: { primary: 1, secondary: 1, tertiary: 8 } },
  { text: "Destino", gender: "m", colorSeed: { primary: 0, secondary: 6, tertiary: 4 } },
  { text: "Brilho", gender: "m", colorSeed: { primary: 2, secondary: 3, tertiary: 5 } },
  { text: "Encanto", gender: "m", colorSeed: { primary: 1, secondary: 7, tertiary: 1 } },
  { text: "Mistério", gender: "m", colorSeed: { primary: 2, secondary: 0, tertiary: 9 } },
  { text: "Magia", gender: "f", colorSeed: { primary: 0, secondary: 4, tertiary: 6 } },
  { text: "Luar", gender: "m", colorSeed: { primary: 2, secondary: 5, tertiary: 2 } },
  { text: "Estrela", gender: "f", colorSeed: { primary: 1, secondary: 8, tertiary: 0 } },
  { text: "Horizonte", gender: "m", colorSeed: { primary: 0, secondary: 2, tertiary: 7 } },
  { text: "Silêncio", gender: "m", colorSeed: { primary: 1, secondary: 3, tertiary: 3 } },
  { text: "Saudade", gender: "f", colorSeed: { primary: 2, secondary: 6, tertiary: 1 } },
  { text: "Alma", gender: "f", colorSeed: { primary: 0, secondary: 1, tertiary: 5 } },
  { text: "Sonho", gender: "m", colorSeed: { primary: 1, secondary: 9, tertiary: 4 } },
  { text: "Segredo", gender: "m", colorSeed: { primary: 2, secondary: 7, tertiary: 8 } },
  { text: "Chama", gender: "f", colorSeed: { primary: 2, secondary: 4, tertiary: 0 } },
  { text: "Neblina", gender: "f", colorSeed: { primary: 0, secondary: 5, tertiary: 9 } },
  { text: "Eclipse", gender: "m", colorSeed: { primary: 1, secondary: 0, tertiary: 2 } },
  { text: "Tempestade", gender: "f", colorSeed: { primary: 2, secondary: 2, tertiary: 6 } },
  { text: "Brisa", gender: "f", colorSeed: { primary: 0, secondary: 3, tertiary: 1 } },
  { text: "Luz", gender: "f", colorSeed: { primary: 1, secondary: 5, tertiary: 5 } },
  { text: "Chuva", gender: "f", colorSeed: { primary: 2, secondary: 1, tertiary: 3 } },
  { text: "Fumaça", gender: "f", colorSeed: { primary: 1, secondary: 2, tertiary: 9 } },
  { text: "Raio", gender: "m", colorSeed: { primary: 2, secondary: 8, tertiary: 4 } },
  { text: "Aurora Secreta", gender: "f", colorSeed: { primary: 0, secondary: 7, tertiary: 0 } },
  { text: "Noite Clara", gender: "f", colorSeed: { primary: 2, secondary: 9, tertiary: 6 } },
  { text: "Céu Aberto", gender: "m", colorSeed: { primary: 0, secondary: 0, tertiary: 8 } },
  { text: "Vento Norte", gender: "m", colorSeed: { primary: 2, secondary: 6, tertiary: 2 } },
  { text: "Mar Profundo", gender: "m", colorSeed: { primary: 1, secondary: 4, tertiary: 1 } },
  { text: "Flor Selvagem", gender: "f", colorSeed: { primary: 0, secondary: 8, tertiary: 5 } },
  { text: "Luz da Manhã", gender: "f", colorSeed: { primary: 1, secondary: 6, tertiary: 7 } },
  { text: "Chuva de Verão", gender: "f", colorSeed: { primary: 2, secondary: 3, tertiary: 0 } },
  { text: "Estrela do Norte", gender: "f", colorSeed: { primary: 0, secondary: 2, tertiary: 4 } },
  { text: "Flor do Campo", gender: "f", colorSeed: { primary: 1, secondary: 1, tertiary: 2 } },
  { text: "Luz do Crepúsculo", gender: "f", colorSeed: { primary: 2, secondary: 5, tertiary: 8 } },
  { text: "Brisa da Serra", gender: "f", colorSeed: { primary: 0, secondary: 9, tertiary: 1 } },
  { text: "Sombra da Noite", gender: "f", colorSeed: { primary: 1, secondary: 0, tertiary: 6 } },
  { text: "Magia da Lua", gender: "f", colorSeed: { primary: 2, secondary: 7, tertiary: 9 } },
  { text: "Mistério do Mar", gender: "m", colorSeed: { primary: 0, secondary: 4, tertiary: 3 } },
  { text: "Encanto da Cidade", gender: "m", colorSeed: { primary: 1, secondary: 3, tertiary: 0 } },
  { text: "Destino do Amor", gender: "m", colorSeed: { primary: 2, secondary: 2, tertiary: 5 } },
  { text: "Alma da Noite", gender: "f", colorSeed: { primary: 0, secondary: 6, tertiary: 9 } },
  { text: "Sonho de Verão", gender: "m", colorSeed: { primary: 1, secondary: 8, tertiary: 7 } },
  { text: "Segredo da Floresta", gender: "m", colorSeed: { primary: 2, secondary: 1, tertiary: 1 } },
  { text: "Chama do Sol", gender: "f", colorSeed: { primary: 2, secondary: 0, tertiary: 4 } },
  { text: "Neblina da Serra", gender: "f", colorSeed: { primary: 0, secondary: 5, tertiary: 6 } },
  { text: "Eclipse da Lua", gender: "m", colorSeed: { primary: 1, secondary: 7, tertiary: 3 } },
  { text: "Tempestade de Inverno", gender: "f", colorSeed: { primary: 2, secondary: 9, tertiary: 2 } },
  { text: "Brilho do Horizonte", gender: "m", colorSeed: { primary: 0, secondary: 1, tertiary: 8 } },
  // 30% more concrete / urban / beauty‑adjacent:
  { text: "Cidade", gender: "f", colorSeed: { primary: 1, secondary: 2, tertiary: 0 } },
  { text: "Rua", gender: "f", colorSeed: { primary: 0, secondary: 3, tertiary: 4 } },
  { text: "Jardim", gender: "m", colorSeed: { primary: 2, secondary: 4, tertiary: 9 } },
  { text: "Vidro", gender: "m", colorSeed: { primary: 1, secondary: 5, tertiary: 6 } },
  { text: "Porta", gender: "f", colorSeed: { primary: 0, secondary: 7, tertiary: 5 } },
  { text: "Janela", gender: "f", colorSeed: { primary: 2, secondary: 8, tertiary: 1 } },
  { text: "Rio", gender: "m", colorSeed: { primary: 0, secondary: 9, tertiary: 3 } },
  { text: "Mar", gender: "m", colorSeed: { primary: 1, secondary: 0, tertiary: 7 } },
  { text: "Pedra", gender: "f", colorSeed: { primary: 2, secondary: 1, tertiary: 2 } },
  { text: "Flor", gender: "f", colorSeed: { primary: 1, secondary: 6, tertiary: 8 } }
];
