# PokeSearch

A lightweight, vanilla JavaScript single-page web application for searching Pokémon by name and building a collection of detailed info cards using the public [PokéAPI](https://pokeapi.co/).

## Features

- **Pokémon Lookup:** Search any Pokémon by name (case-insensitive) and append its card to the grid without duplicates.
- **Detailed Stat Cards:** Displays National Pokédex number, official artwork sprite, types, height, weight, base stats (HP, ATK, DEF), and abilities.
- **Template-Based Rendering:** Clones a semantic `<template>` element (`#pokemon-card-template`) and populates fields safely via DOM APIs.
- **Loading & Error Feedback:** Animated button loading indicator (`withButtonLoading`) and accessible error alerts for invalid or missing Pokémon.
- **Responsive Layout:** Adapts smoothly from multi-column desktop grids to single-column mobile views.

## Project Structure

```text
├── index.html              # Main HTML entry point and card <template>
├── css/
│   └── style.css           # Application layout, theme variables, and card styles
├── src/
│   ├── app.js              # Entry point, event listeners, and workflow controller
│   ├── data/
│   │   └── state.js        # Centralized application state (query, cards, error)
│   ├── ui/
│   │   └── render.js       # DOM rendering and <template> cloning logic
│   └── utils/
│       ├── async.js        # PokéAPI fetch wrapper and button loading animation
│       └── helpers.js      # Input normalization, formatting, and data extraction
├── .gitignore
├── package.json
└── README.md
```
