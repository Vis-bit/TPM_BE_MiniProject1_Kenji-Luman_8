const API_BASE_URL = "https://pokeapi.co/api/v2/pokemon";

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withButtonLoading(button, loadingText, task) {
  if (!button) {
    return await task();
  }

  const originalText = button.textContent;
  let dots = 0;

  button.disabled = true;
  button.textContent = loadingText;

  const loadingInterval = setInterval(() => {
    dots = (dots + 1) % 4;
    button.textContent = `${loadingText}${".".repeat(dots)}`;
  }, 300);

  try {
    return await task();
  } finally {
    clearInterval(loadingInterval);
    button.disabled = false;
    button.textContent = originalText;
  }
}

export async function fetchPokemonAsync(name, { delayMs = 300 } = {}) {
  if (delayMs > 0) {
    await wait(delayMs);
  }

  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(name)}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`No Pokémon found named "${name}".`);
    }
    throw new Error(`Failed to fetch Pokémon (status ${response.status}).`);
  }

  return response.json();
}
