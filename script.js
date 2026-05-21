const flashcard = document.getElementById("flashcard");
const flipButton = document.getElementById("flipButton");
const inputWord = document.getElementById("inputWord");
const inputTranslation = document.getElementById("inputTranslation");
const inputPos = document.getElementById("inputPos");
const inputExample = document.getElementById("inputExample");
const updateButton = document.getElementById("updateButton");
const fillButton = document.getElementById("fillButton");
const saveButton = document.getElementById("saveButton");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const pageIndicator = document.getElementById("pageIndicator");

const cardFields = {
  wordText: document.getElementById("wordText"),
  wordPos: document.getElementById("wordPos"),
  wordTranslation: document.getElementById("wordTranslation"),
  wordExample: document.getElementById("wordExample"),
  backWord: document.getElementById("backWord"),
  backPos: document.getElementById("backPos"),
  backTranslation: document.getElementById("backTranslation"),
  backExample: document.getElementById("backExample"),
};

const exampleData = {
  word: "apple",
  translation: "蘋果",
  pos: "n.",
  example: "I eat an apple every morning.",
};

const wordDatabase = {
  apple: {
    translation: "蘋果",
    pos: "n.",
    example: "I eat an apple every morning.",
  },
  study: {
    translation: "學習",
    pos: "v.",
    example: "She studies English vocabulary daily.",
  },
  book: {
    translation: "書本",
    pos: "n.",
    example: "He borrowed a book from the library.",
  },
  write: {
    translation: "寫",
    pos: "v.",
    example: "Please write your name on the form.",
  },
  happy: {
    translation: "快樂",
    pos: "adj.",
    example: "She feels happy when she listens to music.",
  },
};

let cards = [exampleData];
let currentIndex = 0;

function updateCard(data) {
  cardFields.wordText.textContent = data.word;
  cardFields.wordPos.textContent = data.pos;
  cardFields.wordTranslation.textContent = data.translation;
  cardFields.wordExample.textContent = data.example ? `例句：${data.example}` : "例句：";
  cardFields.backWord.textContent = data.word;
  cardFields.backPos.textContent = data.pos;
  cardFields.backTranslation.textContent = data.translation;
  cardFields.backExample.textContent = data.example || "";
}

function fillInputs(data) {
  inputWord.value = data.word;
  inputTranslation.value = data.translation;
  inputPos.value = data.pos;
  inputExample.value = data.example;
}

function getInputData() {
  return {
    word: inputWord.value.trim() || exampleData.word,
    translation: inputTranslation.value.trim(),
    pos: inputPos.value.trim(),
    example: inputExample.value.trim(),
  };
}

function getNewCardData() {
  const word = inputWord.value.trim();
  if (!word) {
    return null;
  }
  return {
    word,
    translation: inputTranslation.value.trim(),
    pos: inputPos.value.trim(),
    example: inputExample.value.trim(),
  };
}

function getAutoFillData(word) {
  const key = word.trim().toLowerCase();
  const entry = wordDatabase[key];
  if (!entry) {
    return {
      word,
      translation: "",
      pos: "",
      example: "",
    };
  }
  return {
    word,
    translation: entry.translation,
    pos: entry.pos,
    example: entry.example,
  };
}

function updatePageIndicator() {
  pageIndicator.textContent = `${currentIndex + 1} / ${cards.length}`;
  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === cards.length - 1;
}

function renderCard(index) {
  currentIndex = Math.max(0, Math.min(index, cards.length - 1));
  updateCard(cards[currentIndex]);
  updatePageIndicator();
  flashcard.classList.remove("is-flipped");
}

function getAutoFillData(word) {
  const key = word.trim().toLowerCase();
  const entry = wordDatabase[key];
  if (!entry) {
    return {
      word,
      translation: "",
      pos: "",
      example: "",
    };
  }
  return {
    word,
    translation: entry.translation,
    pos: entry.pos,
    example: entry.example,
  };
}

flipButton.addEventListener("click", () => {
  flashcard.classList.toggle("is-flipped");
});

flashcard.addEventListener("click", (event) => {
  if (event.target !== flipButton) {
    flashcard.classList.toggle("is-flipped");
  }
});

updateButton.addEventListener("click", () => {
  const data = getInputData();
  cards[currentIndex] = data;
  renderCard(currentIndex);
});

fillButton.addEventListener("click", () => {
  const word = inputWord.value.trim();
  if (!word) {
    return;
  }
  const data = getAutoFillData(word);
  fillInputs(data);
});

saveButton.addEventListener("click", () => {
  const card = getNewCardData();
  if (!card) {
    alert("請先輸入英文單字，再按儲存。");
    return;
  }
  cards.push(card);
  renderCard(cards.length - 1);
});

prevButton.addEventListener("click", () => {
  renderCard(currentIndex - 1);
});

nextButton.addEventListener("click", () => {
  renderCard(currentIndex + 1);
});

// initial state
renderCard(0);
fillInputs(exampleData);
