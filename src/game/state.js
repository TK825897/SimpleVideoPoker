import { createDeck, drawCards, shuffleDeck } from "./cards.js";
import { evaluateHand } from "./evaluator.js";

export const STARTING_CREDITS = 100;
export const MIN_BET = 1;
export const MAX_BET = 5;

export function createInitialState() {
  return {
    phase: "betting",
    credits: STARTING_CREDITS,
    bet: MIN_BET,
    deck: [],
    hand: [],
    heldCardIds: [],
    lastResult: null,
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case "SET_BET":
      return setBet(state, action.amount);
    case "DEAL":
      return deal(state);
    case "TOGGLE_HOLD":
      return toggleHold(state, action.cardId);
    case "DRAW":
      return draw(state);
    case "NEXT_ROUND":
      return nextRound(state);
    case "RESET_GAME":
      return createInitialState();
    default:
      return state;
  }
}

function setBet(state, amount) {
  if (state.phase !== "betting") return state;

  const bet = clamp(Number(amount), MIN_BET, Math.min(MAX_BET, state.credits));
  return { ...state, bet };
}

function deal(state) {
  if (state.phase !== "betting" || state.credits < state.bet) return state;

  const deck = shuffleDeck(createDeck());
  const drawn = drawCards(deck, 5);

  return {
    ...state,
    phase: "dealt",
    credits: state.credits - state.bet,
    deck: drawn.deck,
    hand: drawn.cards,
    heldCardIds: [],
    lastResult: null,
  };
}

function toggleHold(state, cardId) {
  if (state.phase !== "dealt") return state;

  const held = new Set(state.heldCardIds);
  if (held.has(cardId)) held.delete(cardId);
  else held.add(cardId);

  return {
    ...state,
    heldCardIds: [...held],
  };
}

function draw(state) {
  if (state.phase !== "dealt") return state;

  let deck = state.deck;
  const hand = state.hand.map((card) => {
    if (state.heldCardIds.includes(card.id)) return card;

    const drawn = drawCards(deck, 1);
    deck = drawn.deck;
    return drawn.cards[0];
  });

  const result = evaluateHand(hand);
  const payout = state.bet * result.payoutMultiplier;
  const credits = state.credits + payout;

  return {
    ...state,
    phase: credits <= 0 ? "gameOver" : "drawn",
    credits,
    deck,
    hand,
    heldCardIds: [],
    lastResult: {
      ...result,
      payout,
    },
  };
}

function nextRound(state) {
  if (state.phase !== "drawn") return state;

  return {
    ...state,
    phase: state.credits <= 0 ? "gameOver" : "betting",
    bet: Math.min(state.bet, state.credits),
    deck: [],
    hand: [],
    heldCardIds: [],
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
