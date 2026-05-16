export const SUITS = ["clubs", "diamonds", "hearts", "spades"];
export const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

export const SUIT_SYMBOLS = {
  clubs: "♣",
  diamonds: "♦",
  hearts: "♥",
  spades: "♠",
};

export function createDeck() {
  return SUITS.flatMap((suit) =>
    RANKS.map((rank) => ({
      id: `${rank}-${suit}`,
      rank,
      suit,
    })),
  );
}

export function shuffleDeck(deck, randomFn = undefined) {
  const shuffled = [...deck];

  let randomValues = null;
  if (!randomFn) {
    randomValues = new Uint32Array(shuffled.length);
    crypto.getRandomValues(randomValues);
  }

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    let random;
    if (randomFn) {
      random = randomFn();
    } else {
      random = randomValues[index] / (0xffffffff + 1);
    }

    const swapIndex = Math.floor(random * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

export function drawCards(deck, count) {
  return {
    cards: deck.slice(0, count),
    deck: deck.slice(count),
  };
}
