# 📘 Pokedex Lite

A fast, minimal, and responsive Pokédex web app that allows users to browse, search, filter, and favorite Pokémon using real-time data from the PokéAPI.

---

## 🚀 Features

- 🔍 Search Pokémon by name
- 🧬 Filter Pokémon by type
- ❤️ Add/remove favorites (stored locally)
- 📄 Pagination for smooth browsing
- ⚡ Fast data fetching with optimized rendering
- 🎨 Clean UI with Tailwind CSS

---

## 🛠️ Tech Stack

### 1. Next.js (App Router)

Used as the core framework for building the application.

- Server-side rendering for initial data fetch
- App Router for modern routing structure
- Optimized performance and SEO

---

### 2. React (Client Components)

Used for interactivity like search, filters, and favorites.

- State management with `useState`
- Custom hooks like `useFavorites`

---

### 3. Tailwind CSS

Used for styling the UI.

- Utility-first approach
- Responsive design
- Custom theme with fonts

---

### 4. PokéAPI

External API used to fetch Pokémon data.

- Pagination support
- Detailed Pokémon stats, types, abilities

---

### 5. Next/Image Optimization

Used for optimized image loading in Pokémon cards.

---

### 6. Heroicons

Used for icons like search, favorite (heart), etc.

---

## 📦 Installation & Setup

### 1. Clone the repository

git clone `https://github.com/Bhavin-Patel-dev/pokedex-lite.git`

cd `pokedex-lite`

### 2. Install dependencies

npm install

### 3. Run the development server

npm run dev

### 4. Open in browser

http://localhost:3000

---

## 🧠 Project Architecture
```
src/
└── app/
├── components/
│ ├── Pagination.jsx
│ ├── PokemonCard.jsx
│ ├── PokemonClientView.jsx
│ ├── PokemonGrid.jsx
│ ├── PokemonModal.jsx
│ ├── SearchBar.jsx
│ ├── TypeBadge.jsx
│ └── TypeFilter.jsx
│
├── lib/
│ ├── pokemon.js # API logic
│ ├── typeColors.js # UI color mapping
│ └── useFavorites.js # custom hook
│
├── globals.css
├── layout.js
└── page.js
```
---

## ⚠️ Challenges Faced & Solutions

### 1. Multiple API Calls Performance Issue

**Solution:** Used Promise.all() to fetch data in parallel.

### 2. Hydration Issues (Next.js)

**Solution:** Safe localStorage access using typeof window check.

### 3. State Duplication Bug

**Solution:** Centralized hook usage in parent component.

### 4. Pagination UI Complexity

**Solution:** Smart pagination with dynamic page range.

### 5. UI Layering Issue

**Solution:** Fixed using proper z-index.
