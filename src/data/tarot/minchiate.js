const trumps = [
  "Momus / The Fool",
  "I - Mercury",
  "II - Amor",
  "III - Venus",
  "IV - Bacchus",
  "V - Prudence",
  "VI - Charity",
  "VII - Justice",
  "VIII - Hope",
  "IX - Strength",
  "X - Fortune",
  "XI - Old Age",
  "XII - Youth",
  "XIII - Adolescence",
  "XIV - Infancy",
  "XV - Taste",
  "XVI - Touch",
  "XVII - Smell",
  "XVIII - Hearing",
  "XIX - Sight",
  "XX - Fire",
  "XXI - Earth",
  "XXII - Water",
  "XXIII - Air",
  "XXIV - December / Capricorn",
  "XXV - November / Sagittarius",
  "XXVI - September / Libra",
  "XXVII - October / Scorpio",
  "XXVIII - August / Virgo",
  "XXIX - July / Leo",
  "XXX - June / Cancer",
  "XXXI - May / Gemini",
  "XXXII - April / Taurus",
  "XXXIII - March / Aries",
  "XXXIV - February / Pisces",
  "XXXV - January / Aquarius",
  "XXXVI - Star",
  "XXXVII - Moon",
  "XXXVIII - Sun",
  "XXXIX - World",
  "XL - Renown / Judgement"
];

const suits = [
  "Spades / Africa",
  "Hearts / Europe",
  "Clubs / Americas",
  "Diamonds / Asia"
];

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
  "Jack",
  "Knight",
  "Queen",
  "King"
];

const plainCards = suits.flatMap((suit) =>
  ranks.map((rank) => `${rank} of ${suit}`)
);

const minchiate = {
  id: "minchiate",
  name: "Minchiate / Expanded Historical (bộ)",
  description: "97 lá, biến thể Tarot mở rộng với virtues, senses, elements, zodiac.",
  sourceNote:
    "Historical Minchiate-style 97-card structure. No images or commercial guidebook text included.",
  cards: [...trumps, ...plainCards].map((name, index) => ({
    id: `minchiate-${index + 1}`,
    name
  }))
};

export default minchiate;
