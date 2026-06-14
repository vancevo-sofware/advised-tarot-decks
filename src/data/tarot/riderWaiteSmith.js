const majorArcana = [
  "The Fool",
  "The Magician",
  "The High Priestess",
  "The Empress",
  "The Emperor",
  "The Hierophant",
  "The Lovers",
  "The Chariot",
  "Strength",
  "The Hermit",
  "Wheel of Fortune",
  "Justice",
  "The Hanged Man",
  "Death",
  "Temperance",
  "The Devil",
  "The Tower",
  "The Star",
  "The Moon",
  "The Sun",
  "Judgement",
  "The World"
];

const suits = ["Wands", "Cups", "Swords", "Pentacles"];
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

const riderWaiteSmith = {
  id: "rws",
  name: "Rider–Waite–Smith (bộ)",
  description: "78 lá, hệ Tarot phổ biến nhất cho đọc bài hiện đại.",
  sourceNote:
    "Card names follow the common 78-card Rider–Waite–Smith structure. No images or commercial guidebook text included.",
  cards: [...majorArcana, ...minorArcana].map((name, index) => ({
    id: `rws-${index + 1}`,
    name
  }))
};

export default riderWaiteSmith;
