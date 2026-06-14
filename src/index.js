import readline from "readline";
import { tarotDecks, guideDecks } from "./data/index.js";
import { drawCardsWithoutReplacement, drawOneCard } from "./utils/random.js";

const TAROT_DRAW_COUNT = 4;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: process.stdin.isTTY
});

const lineIterator = rl[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lineIterator.next();

  if (done) {
    return "";
  }

  return String(value).trim();
}

function printDeckOptions(title, decks) {
  console.log(`\n${title}`);
  console.log("=".repeat(title.length));

  decks.forEach((deck, index) => {
    console.log(`${index + 1}. ${deck.name}`);
    console.log(`----> ${deck.description}`);
  });
}

async function chooseDeck(title, decks) {
  while (true) {
    printDeckOptions(title, decks);

    const answer = await ask("\nNhập số bạn chọn: ");
    const choice = Number(answer);

    if (Number.isInteger(choice) && choice >= 1 && choice <= decks.length) {
      return decks[choice - 1];
    }

    console.log("\nLựa chọn không hợp lệ. Vui lòng nhập lại.");
  }
}

function formatGuideCard(card) {
  const symbol = card.symbol ? `${card.symbol} ` : "";
  return `${symbol}${card.name}: ${card.text}`;
}

async function main() {
  try {
    console.log("\n==============================");
    console.log("TAROT RANDOM DRAW");
    console.log("==============================");

    console.log("\nINPUT");
    console.log("-----");

    const question = await ask("1. Câu hỏi của bạn: ");
    const selectedTarotDeck = await chooseDeck("2. Chọn bộ bài Tarot", tarotDecks);
    const selectedGuideDeck = await chooseDeck("3. Chọn bộ bài Guide", guideDecks);

    const tarotResult = drawCardsWithoutReplacement(
      selectedTarotDeck.cards,
      TAROT_DRAW_COUNT,
      true
    );

    const guideResult = drawOneCard(selectedGuideDeck.cards);

    console.log("\n==============================");
    console.log("OUTPUT");
    console.log("==============================");

    console.log("\nCÂU HỎI");
    console.log("------");
    console.log(question || "Không có câu hỏi.");

    console.log("\nBỘ BÀI ĐÃ CHỌN");
    console.log("--------------");
    console.log(`Tarot: ${selectedTarotDeck.name}`);
    console.log(`Guide: ${selectedGuideDeck.name}`);

    console.log("\nKẾT QUẢ RÚT TAROT");
    console.log("-----------------");
    tarotResult.forEach((item) => {
      console.log(`Pile ${item.pile}: ${item.name} - ${item.orientation}`);
    });

    console.log("\nPILE GUIDE");
    console.log("----------");
    console.log(formatGuideCard(guideResult));

    console.log("\n==============================");
    console.log("Hoàn tất rút bài.");
    console.log("==============================\n");
  } catch (error) {
    console.error("\nĐã có lỗi xảy ra:", error.message);
  } finally {
    rl.close();
  }
}

main();
