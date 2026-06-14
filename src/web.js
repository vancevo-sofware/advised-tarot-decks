import { tarotDecks, guideDecks } from "./data/index.js";
import { drawCardsWithoutReplacement, drawOneCard } from "./utils/random.js";

// App State
let selectedTarotDeck = tarotDecks[0];
let selectedGuideDeck = guideDecks[0];
let currentTarotResult = [];
let currentGuideResult = null;

// DOM Elements
const questionInput = document.getElementById("question-input");
const tarotGrid = document.getElementById("tarot-decks-grid");
const guideGrid = document.getElementById("guide-decks-grid");
const drawBtn = document.getElementById("draw-btn");
const setupView = document.getElementById("setup-view");
const resultView = document.getElementById("result-view");

const summaryQuestion = document.getElementById("summary-question");
const summaryTarotDeck = document.getElementById("summary-tarot-deck");
const summaryGuideDeck = document.getElementById("summary-guide-deck");
const tarotCardsSpread = document.getElementById("tarot-cards-spread");
const guideCardContainer = document.getElementById("guide-card-container");
const guideRevealSymbol = document.getElementById("guide-reveal-symbol");
const guideRevealName = document.getElementById("guide-reveal-name");
const guideRevealText = document.getElementById("guide-reveal-text");

const resetBtn = document.getElementById("reset-btn");
const copyBtn = document.getElementById("copy-btn");

// Init App
function init() {
  renderTarotDecks();
  renderGuideDecks();
  setupEventListeners();
}

// Render Tarot Decks
function renderTarotDecks() {
  tarotGrid.innerHTML = "";
  tarotDecks.forEach((deck) => {
    const card = document.createElement("div");
    card.className = `deck-option ${selectedTarotDeck.id === deck.id ? "selected" : ""}`;
    card.innerHTML = `
      <div class="deck-header">
        <span class="deck-name">${deck.name}</span>
        <span class="deck-count">${deck.cards.length} lá</span>
      </div>
      <div class="deck-desc">${deck.description}</div>
      <div class="deck-source">${deck.sourceNote || ""}</div>
    `;
    card.addEventListener("click", () => {
      selectedTarotDeck = deck;
      document.querySelectorAll("#tarot-decks-grid .deck-option").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
    });
    tarotGrid.appendChild(card);
  });
}

// Render Guide Decks
function renderGuideDecks() {
  guideGrid.innerHTML = "";
  guideDecks.forEach((deck) => {
    const card = document.createElement("div");
    card.className = `deck-option ${selectedGuideDeck.id === deck.id ? "selected" : ""}`;
    card.innerHTML = `
      <div class="deck-header">
        <span class="deck-name">${deck.name}</span>
        <span class="deck-count">${deck.cards.length} lá</span>
      </div>
      <div class="deck-desc">${deck.description}</div>
      <div class="deck-source">${deck.sourceNote || ""}</div>
    `;
    card.addEventListener("click", () => {
      selectedGuideDeck = deck;
      document.querySelectorAll("#guide-decks-grid .deck-option").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
    });
    guideGrid.appendChild(card);
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Draw Action
  drawBtn.addEventListener("click", performDraw);

  // Card flips on click
  document.querySelectorAll(".card-container").forEach((container) => {
    container.addEventListener("click", () => {
      container.classList.toggle("revealed");
    });
  });

  guideCardContainer.addEventListener("click", () => {
    guideCardContainer.classList.toggle("revealed");
  });

  // Reset Action
  resetBtn.addEventListener("click", () => {
    transitionView(resultView, setupView);
    // Optional: focus back on question
    setTimeout(() => questionInput.focus(), 500);
  });

  // Copy Action
  copyBtn.addEventListener("click", copyResultsToClipboard);
}

// Transition Panel Animation
function transitionView(fromView, toView) {
  fromView.classList.remove("active");
  setTimeout(() => {
    fromView.style.display = "none";
    toView.style.display = "block";
    // Trigger browser reflow
    toView.offsetHeight;
    toView.classList.add("active");
  }, 500);
}

// Get clean symbol for guide cards
function getGuideSymbol(deck, card) {
  if (deck.id === "elder-futhark-runes") {
    return card.symbol || "ᛗ";
  }
  if (deck.id === "i-ching-hexagrams") {
    // Extract hexagram symbol from card name (first character)
    return card.name.charAt(0);
  }
  // Default for Petit Lenormand
  return "🃏";
}

// Get clean name for guide cards (e.g. stripping hexagram symbol if present)
function getGuideName(deck, card) {
  if (deck.id === "i-ching-hexagrams") {
    // Strip the hexagram symbol and extra spaces from beginning
    return card.name.substring(1).trim();
  }
  return card.name;
}

// Perform Tarot & Guide Draws
function performDraw() {
  const question = questionInput.value.trim() || "Không có câu hỏi.";
  
  // Draw cards using the shared utility functions
  currentTarotResult = drawCardsWithoutReplacement(selectedTarotDeck.cards, 4, true);
  currentGuideResult = drawOneCard(selectedGuideDeck.cards);

  // Populate Results UI
  summaryQuestion.textContent = question;
  summaryTarotDeck.textContent = selectedTarotDeck.name;
  summaryGuideDeck.textContent = selectedGuideDeck.name;

  // Set Tarot card values & states
  const cardContainers = document.querySelectorAll(".card-container");
  currentTarotResult.forEach((cardResult, index) => {
    const container = cardContainers[index];
    container.classList.remove("revealed");
    container.classList.remove("reversed-orientation");

    const nameEl = container.querySelector(".card-name");
    const badgeEl = container.querySelector(".card-orientation-badge");

    nameEl.textContent = cardResult.name;
    
    if (cardResult.orientation === "reversed") {
      badgeEl.textContent = "Ngược";
      badgeEl.className = "card-orientation-badge orientation-reversed";
      container.classList.add("reversed-orientation");
    } else {
      badgeEl.textContent = "Xuôi";
      badgeEl.className = "card-orientation-badge orientation-upright";
    }
  });

  // Set Guide card values & states
  guideCardContainer.classList.remove("revealed");
  const symbol = getGuideSymbol(selectedGuideDeck, currentGuideResult);
  const name = getGuideName(selectedGuideDeck, currentGuideResult);

  guideRevealSymbol.textContent = symbol;
  guideRevealName.textContent = name;
  guideRevealText.textContent = currentGuideResult.text;

  // Switch to Results View
  transitionView(setupView, resultView);
}

// Copy results to clipboard matching CLI output format
function copyResultsToClipboard() {
  const question = questionInput.value.trim() || "Không có câu hỏi.";
  
  let output = "";
  output += "==============================\n";
  output += "TAROT RANDOM DRAW\n";
  output += "==============================\n\n";
  
  output += "INPUT\n";
  output += "-----\n";
  output += `1. Câu hỏi của bạn: ${question}\n\n`;
  
  output += "==============================\n";
  output += "OUTPUT\n";
  output += "==============================\n\n";
  
  output += "CÂU HỎI\n";
  output += "------\n";
  output += `${question}\n\n`;
  
  output += "BỘ BÀI ĐÃ CHỌN\n";
  output += "--------------\n";
  output += `Tarot: ${selectedTarotDeck.name}\n`;
  output += `Guide: ${selectedGuideDeck.name}\n\n`;
  
  output += "KẾT QUẢ RÚT TAROT\n";
  output += "-----------------\n";
  currentTarotResult.forEach((item) => {
    output += `Pile ${item.pile}: ${item.name} - ${item.orientation}\n`;
  });
  output += "\n";
  
  output += "PILE GUIDE\n";
  output += "----------\n";
  
  const symbolStr = currentGuideResult.symbol ? `${currentGuideResult.symbol} ` : "";
  output += `${symbolStr}${currentGuideResult.name}: ${currentGuideResult.text}\n\n`;
  
  output += "==============================\n";
  output += "Hoàn tất rút bài.\n";
  output += "==============================\n";

  navigator.clipboard.writeText(output)
    .then(() => {
      showToast("Đã sao chép kết quả vào bộ nhớ tạm!");
    })
    .catch((err) => {
      console.error("Lỗi khi sao chép:", err);
      showToast("Không thể sao chép kết quả.");
    });
}

// Show Toast message
function showToast(message) {
  // Remove existing toast if any
  const existingToast = document.querySelector(".toast");
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger reveal
  setTimeout(() => {
    toast.classList.add("show");
  }, 50);

  // Hide and remove after 2.5 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 2500);
}

// Start app
window.addEventListener("DOMContentLoaded", init);
