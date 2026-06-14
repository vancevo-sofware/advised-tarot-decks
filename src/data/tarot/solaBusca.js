const trumps = [
  "Matto",
  "I - Panfilio",
  "II - Postumio",
  "III - Lenpio",
  "IV - Mario",
  "V - Catone",
  "VI - Sesto",
  "VII - Deo Tauro",
  "VIII - Nerone",
  "IX - Falco",
  "X - Venturio",
  "XI - Tulio",
  "XII - Carbone",
  "XIII - Catulo",
  "XIV - Bocho",
  "XV - Metelo",
  "XVI - Olivo",
  "XVII - Ipeo",
  "XVIII - Lentulo",
  "XIX - Sabino",
  "XX - Nenbroto",
  "XXI - Nabuchodenasor"
];

const plainSuits = [
  {
    suit: "Cups",
    courtNames: {
      Knight: "Knight of Cups (Natanabo)",
      Queen: "Queen of Cups (Polisena)",
      King: "King of Cups (Lucio Cecilio R.)"
    }
  },
  {
    suit: "Coins",
    courtNames: {
      Knight: "Knight of Coins (Sarafino)",
      Queen: "Queen of Coins (Elena)",
      King: "King of Coins (R. Filipo)"
    }
  },
  {
    suit: "Batons",
    courtNames: {
      Knight: "Knight of Batons (Apolino)",
      Queen: "Queen of Batons (Palas)",
      King: "King of Batons (Levio Plauto R.)"
    }
  },
  {
    suit: "Swords",
    courtNames: {
      Knight: "Knight of Swords (Amone)",
      Queen: "Queen of Swords (Olinpia)",
      King: "King of Swords (Alecxandro M.)"
    }
  }
];

const numberRanks = [
  "Ace",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten"
];

const plainCards = plainSuits.flatMap(({ suit, courtNames }) => {
  const numbered = numberRanks.map((rank) => `${rank} of ${suit}`);
  return [
    ...numbered,
    `Knave of ${suit}`,
    courtNames.Knight,
    courtNames.Queen,
    courtNames.King
  ];
});

const solaBusca = {
  id: "sola-busca",
  name: "Sola Busca (bộ)",
  description: "78 lá, một trong những bộ Tarot hoàn chỉnh cổ nhất còn tồn tại.",
  sourceNote:
    "Historical Sola Busca card titles/structure. No images or commercial guidebook text included.",
  cards: [...trumps, ...plainCards].map((name, index) => ({
    id: `sola-busca-${index + 1}`,
    name
  }))
};

export default solaBusca;
