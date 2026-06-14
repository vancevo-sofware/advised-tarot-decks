function getRandomIndex(array) {
  if (!Array.isArray(array) || array.length === 0) {
    throw new Error("Cannot randomize an empty array.");
  }
  return Math.floor(Math.random() * array.length);
}

function getRandomOrientation() {
  return Math.random() < 0.5 ? "upright" : "reversed";
}

function drawCardsWithoutReplacement(deckCards, count, withOrientation = false) {
  if (!Array.isArray(deckCards)) {
    throw new Error("deckCards must be an array.");
  }

  if (count > deckCards.length) {
    throw new Error(`Cannot draw ${count} cards from a deck with only ${deckCards.length} cards.`);
  }

  const copiedDeck = [...deckCards];
  const result = [];

  for (let i = 0; i < count; i++) {
    const randomIndex = getRandomIndex(copiedDeck);
    const card = copiedDeck.splice(randomIndex, 1)[0];

    result.push({
      pile: i + 1,
      ...card,
      ...(withOrientation ? { orientation: getRandomOrientation() } : {})
    });
  }

  return result;
}

function drawOneCard(deckCards) {
  const randomIndex = getRandomIndex(deckCards);
  return deckCards[randomIndex];
}

export {
  getRandomIndex,
  getRandomOrientation,
  drawCardsWithoutReplacement,
  drawOneCard
};
