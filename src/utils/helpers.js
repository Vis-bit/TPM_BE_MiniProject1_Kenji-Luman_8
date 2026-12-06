export function normalizePokemonName(input) {
  return String(input || "")
    .trim()
    .toLowerCase();
}

export function formatLabel(str) {
  if (!str) return "";
  return str
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatHeightMeters(decimeters) {
  return `${(decimeters / 10).toFixed(1)} m`;
}

export function formatWeightKg(hectograms) {
  return `${(hectograms / 10).toFixed(1)} kg`;
}

export function extractPokemonCardData(raw) {
  const stats = {};
  for (const entry of raw.stats || []) {
    stats[entry.stat.name] = entry.base_stat;
  }

  return {
    id: raw.id,
    name: formatLabel(raw.name),
    sprite:
      raw.sprites?.other?.["official-artwork"]?.front_default ||
      raw.sprites?.front_default ||
      "",
    types: (raw.types || []).map((t) => formatLabel(t.type.name)),
    height: formatHeightMeters(raw.height ?? 0),
    weight: formatWeightKg(raw.weight ?? 0),
    abilities: (raw.abilities || []).map((a) => formatLabel(a.ability.name)),
    hp: stats.hp ?? 0,
    attack: stats.attack ?? 0,
    defense: stats.defense ?? 0,
  };
}

export function hasPokemonCard(cards, pokemonId) {
  return cards.some((card) => card.id === pokemonId);
}

export function removePokemonCard(cards, pokemonId) {
  return cards.filter((card) => card.id !== pokemonId);
}
