import { MAX_BET, MIN_BET } from "../game/state.js";
import { HAND_LABELS, PAYOUTS } from "../game/evaluator.js";
import { SUIT_SYMBOLS } from "../game/cards.js";

export function render(app, state, dispatch) {
  app.innerHTML = `
    <section class="game-shell">
      <header class="topbar">
        <div>
          <h1>Simple Video Poker</h1>
          <p>${statusText(state)}</p>
        </div>
        <div class="meters" aria-label="Game totals">
          <span>Credits <strong>${state.credits}</strong></span>
          <span>Bet <strong>${state.bet}</strong></span>
        </div>
      </header>

      <section class="table" aria-label="Poker table">
        <div class="hand">
          ${renderHand(state)}
        </div>
        <div class="result">
          ${renderResult(state)}
        </div>
      </section>

      <section class="controls" aria-label="Game controls">
        ${renderControls(state)}
      </section>

      <section class="paytable" aria-label="Pay table">
        ${renderPaytable()}
      </section>
    </section>
  `;

  bindEvents(app, state, dispatch);
}

function renderHand(state) {
  if (state.hand.length === 0) {
    return Array.from({ length: 5 }, () => `<div class="card empty" aria-hidden="true"></div>`).join("");
  }

  return state.hand
    .map((card) => {
      const held = state.heldCardIds.includes(card.id);
      const red = card.suit === "hearts" || card.suit === "diamonds";

      return `
        <button
          class="card ${red ? "red" : "black"} ${held ? "held" : ""}"
          data-action="toggle-hold"
          data-card-id="${card.id}"
          ${state.phase !== "dealt" ? "disabled" : ""}
          aria-pressed="${held}"
        >
          <span class="held-label">${held ? "HELD" : ""}</span>
          <span class="rank">${card.rank}</span>
          <span class="suit">${SUIT_SYMBOLS[card.suit]}</span>
        </button>
      `;
    })
    .join("");
}

function renderResult(state) {
  if (state.phase === "gameOver") {
    return `<strong>Game Over</strong><span>You are out of credits.</span>`;
  }

  if (!state.lastResult) {
    return `<strong>${state.phase === "betting" ? "Place your bet" : "Choose cards to hold"}</strong><span>${state.phase === "dealt" ? "Draw once to finish the hand." : "Deal five cards to start."}</span>`;
  }

  return `
    <strong>${state.lastResult.label}</strong>
    <span>Payout ${state.lastResult.payout}</span>
  `;
}

function renderControls(state) {
  if (state.phase === "gameOver") {
    return `<button class="primary" data-action="reset">New Game</button>`;
  }

  if (state.phase === "betting") {
    return `
      <div class="bet-controls">
        <button data-action="decrease-bet" ${state.bet <= MIN_BET ? "disabled" : ""}>-</button>
        <input type="range" min="${MIN_BET}" max="${Math.min(MAX_BET, state.credits)}" value="${state.bet}" data-action="set-bet" />
        <button data-action="increase-bet" ${state.bet >= Math.min(MAX_BET, state.credits) ? "disabled" : ""}>+</button>
      </div>
      <button class="primary" data-action="deal" ${state.credits < state.bet ? "disabled" : ""}>Deal</button>
    `;
  }

  if (state.phase === "dealt") {
    return `<button class="primary" data-action="draw">Draw</button>`;
  }

  return `<button class="primary" data-action="next-round">Next Round</button>`;
}

function renderPaytable() {
  const rows = [
    "royalFlush",
    "straightFlush",
    "fourOfAKind",
    "fullHouse",
    "flush",
    "straight",
    "threeOfAKind",
    "twoPair",
    "jacksOrBetter",
  ];

  return rows
    .map((rank) => `<div><span>${HAND_LABELS[rank]}</span><strong>${PAYOUTS[rank]}x</strong></div>`)
    .join("");
}

function statusText(state) {
  if (state.phase === "betting") return "Set a wager, then deal.";
  if (state.phase === "dealt") return "Hold the cards you want to keep.";
  if (state.phase === "drawn") return "Hand complete.";
  return "Start over with a fresh bankroll.";
}

function bindEvents(app, state, dispatch) {
  app.querySelectorAll("[data-action]").forEach((element) => {
    element.addEventListener("click", () => {
      const action = element.dataset.action;

      if (action === "deal") dispatch({ type: "DEAL" });
      if (action === "draw") dispatch({ type: "DRAW" });
      if (action === "next-round") dispatch({ type: "NEXT_ROUND" });
      if (action === "reset") dispatch({ type: "RESET_GAME" });
      if (action === "toggle-hold") dispatch({ type: "TOGGLE_HOLD", cardId: element.dataset.cardId });
      if (action === "decrease-bet") dispatch({ type: "SET_BET", amount: state.bet - 1 });
      if (action === "increase-bet") dispatch({ type: "SET_BET", amount: state.bet + 1 });
    });
  });

  const betInput = app.querySelector('[data-action="set-bet"]');
  betInput?.addEventListener("input", (event) => {
    dispatch({ type: "SET_BET", amount: Number(event.target.value) });
  });
}
