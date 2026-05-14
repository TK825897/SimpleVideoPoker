import { createInitialState, reducer } from "./game/state.js";
import { loadGame, saveGame } from "./storage/saveGame.js";
import { render } from "./ui/render.js";

const app = document.querySelector("#app");
let state = loadGame() ?? createInitialState();

function dispatch(action) {
  state = reducer(state, action);
  saveGame(state);
  render(app, state, dispatch);
}

render(app, state, dispatch);
