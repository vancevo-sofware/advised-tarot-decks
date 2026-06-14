const majorArcana = [
  "Le Mat",
  "Le Bateleur",
  "La Papesse",
  "L'Impératrice",
  "L'Empereur",
  "Le Pape",
  "L'Amoureux",
  "Le Chariot",
  "La Justice",
  "L'Hermite",
  "La Roue de Fortune",
  "La Force",
  "Le Pendu",
  "La Mort",
  "Tempérance",
  "Le Diable",
  "La Maison Dieu",
  "L'Étoile",
  "La Lune",
  "Le Soleil",
  "Le Jugement",
  "Le Monde"
];

const suits = ["Batons", "Cups", "Swords", "Coins"];
const ranks = [
  "Ace",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Page",
  "Knight",
  "Queen",
  "King"
];

const minorArcana = suits.flatMap((suit) =>
  ranks.map((rank) => `${rank} of ${suit}`)
);

const tarotDeMarseille = {
  id: "marseille",
  name: "Tarot de Marseille (bộ)",
  description: "78 lá, hệ Tarot cổ điển Pháp/Ý, hợp vibe truyền thống.",
  sourceNote:
    "Card names follow the historical Tarot de Marseille / Italian-suited tarot pattern. No images or commercial guidebook text included.",
  cards: [...majorArcana, ...minorArcana].map((name, index) => ({
    id: `marseille-${index + 1}`,
    name
  }))
};

export default tarotDeMarseille;
