export const state = {
  query: "",
  cards: [],
  error: null,
};

export function setState(patch) {
  Object.assign(state, patch);
}
