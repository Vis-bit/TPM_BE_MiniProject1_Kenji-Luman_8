function createBadgeElement(typeLabel) {
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = typeLabel;
  return badge;
}

function createAbilityItem(abilityLabel) {
  const li = document.createElement("li");
  li.textContent = abilityLabel;
  return li;
}

function buildCardElement(templateEl, pokemon) {
  const instance = templateEl.content.cloneNode(true);
  const cardEl = instance.querySelector(".pokemon-card");

  if (cardEl) {
    cardEl.dataset.pokemonId = String(pokemon.id);
  }

  const removeBtnEl = instance.querySelector(".remove-card-btn");
  if (removeBtnEl) {
    removeBtnEl.dataset.pokemonId = String(pokemon.id);
    removeBtnEl.setAttribute("aria-label", `Remove ${pokemon.name}`);
  }

  const dexIdEl = instance.querySelector(".dex-id");
  if (dexIdEl) {
    dexIdEl.textContent = `#${String(pokemon.id).padStart(3, "0")}`;
  }

  const nameEl = instance.querySelector(".pokemon-name");
  if (nameEl) {
    nameEl.textContent = pokemon.name;
  }

  const typesContainerEl = instance.querySelector(".types");
  if (typesContainerEl) {
    typesContainerEl.replaceChildren(
      ...(pokemon.types || []).map(createBadgeElement),
    );
  }

  const spriteEl = instance.querySelector(".sprite");
  if (spriteEl) {
    if (pokemon.sprite) {
      spriteEl.src = pokemon.sprite;
      spriteEl.alt = `${pokemon.name} artwork`;
      spriteEl.hidden = false;
    } else {
      spriteEl.removeAttribute("src");
      spriteEl.alt = "";
      spriteEl.hidden = true;
    }
  }

  const heightEl = instance.querySelector(".height");
  if (heightEl) {
    heightEl.textContent = pokemon.height;
  }

  const weightEl = instance.querySelector(".weight");
  if (weightEl) {
    weightEl.textContent = pokemon.weight;
  }

  const hpEl = instance.querySelector(".hp");
  if (hpEl) {
    hpEl.textContent = pokemon.hp;
  }

  const attackEl = instance.querySelector(".attack");
  if (attackEl) {
    attackEl.textContent = pokemon.attack;
  }

  const defenseEl = instance.querySelector(".defense");
  if (defenseEl) {
    defenseEl.textContent = pokemon.defense;
  }

  const abilitiesListEl = instance.querySelector(".abilities-list");
  if (abilitiesListEl) {
    abilitiesListEl.replaceChildren(
      ...(pokemon.abilities || []).map(createAbilityItem),
    );
  }

  return cardEl || instance;
}

export function renderApp(container, templateEl, errorEl, state) {
  if (!container || !templateEl || !errorEl) return;

  container.replaceChildren();

  if (state.error) {
    errorEl.hidden = false;
    errorEl.textContent = state.error;
  } else {
    errorEl.hidden = true;
    errorEl.textContent = "";
  }

  if (state.cards.length === 0) {
    container.className = "pokemon-card-container empty";

    const emptyText = document.createElement("p");
    emptyText.textContent =
      "Search for a Pokémon name to start building your list.";

    container.appendChild(emptyText);
    return;
  } else {
    container.classList.remove("empty");
  }

  for (const pokemon of state.cards) {
    container.appendChild(buildCardElement(templateEl, pokemon));
  }
}
