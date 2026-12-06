import { state, setState } from "./data/state.js";
import {
  normalizePokemonName,
  extractPokemonCardData,
  hasPokemonCard,
  removePokemonCard,
} from "./utils/helpers.js";
import { fetchPokemonAsync, withButtonLoading } from "./utils/async.js";
import { renderApp } from "./ui/render.js";

const formEl = document.querySelector("#pokemon-search-form");
const inputEl = document.querySelector("#pokemon-name-input");
const submitBtnEl = formEl?.querySelector("#submit-btn");
const listContainerEl = document.querySelector("#pokemon-card-container");
const cardTemplateEl = document.querySelector("#pokemon-card-template");
const errorEl = document.querySelector("#error-message");

async function handleAddPokemon(rawInput) {
  const query = normalizePokemonName(rawInput);

  if (!query) {
    setState({
      query: "",
      error: "Please enter a Pokémon name.",
    });
    renderApp(listContainerEl, cardTemplateEl, errorEl, state);
    return;
  }

  setState({ query, error: null });

  try {
    const cardData = await withButtonLoading(
      submitBtnEl,
      "Searching",
      async () => {
        const rawPokemon = await fetchPokemonAsync(query, { delayMs: 300 });
        return extractPokemonCardData(rawPokemon);
      },
    );

    const nextCards = hasPokemonCard(state.cards, cardData.id)
      ? state.cards
      : [...state.cards, cardData];

    setState({
      cards: nextCards,
      error: null,
    });
  } catch (err) {
    setState({
      error: Error.isError(err) ? err.message : "Something went wrong.",
    });
  }

  renderApp(listContainerEl, cardTemplateEl, errorEl, state);
}

function handleRemovePokemon(pokemonId) {
  const nextCards = removePokemonCard(state.cards, pokemonId);
  setState({ cards: nextCards, error: null });
  renderApp(listContainerEl, cardTemplateEl, errorEl, state);
}

formEl?.addEventListener("submit", (e) => {
  e.preventDefault();
  handleAddPokemon(inputEl?.value);
  if (inputEl) {
    inputEl.value = "";
  }
});

listContainerEl?.addEventListener("click", (e) => {
  const removeBtn = e.target.closest(".remove-card-btn");
  if (!removeBtn) return;

  const pokemonId = Number(removeBtn.dataset.pokemonId);
  if (!Number.isNaN(pokemonId)) {
    handleRemovePokemon(pokemonId);
  }
});

renderApp(listContainerEl, cardTemplateEl, errorEl, state);
