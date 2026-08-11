# Scarf Life — Prototype E-commerce

Prototype frontend pour la boutique de hijabs "Scarf Life" (Instagram @scarf_life16).

## Stack
- React + Vite + TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- Zustand (panier / favoris / commandes / profil, persistés en localStorage)
- React Router
- Lucide React (icônes)

## Installation

```bash
npm install
npm run dev
```

Le site sera disponible sur http://localhost:5173

## Build de production

```bash
npm run build
```

Les fichiers finaux seront générés dans `dist/`.

## Structure

- `src/lib/products.ts` — données produits (Sultan en coton, 12 couleurs ; Brise de Soie en voile, 4 couleurs) avec vos photos réelles
- `src/store/` — état global (panier, favoris, commandes, profil, toasts)
- `src/components/` — Navbar, MobileNav, Hero, ProductCard, ColorSwatches, ReelsSection, SearchOverlay, Footer, etc.
- `src/pages/` — Home, Shop, ProductDetail, Favorites, Cart, Checkout, MyOrders, Profile

## Notes sur les produits

Les photos "Sultan" (les 3 photos avec plusieurs foulards pliés) ont été recadrées automatiquement en couleurs individuelles. Si vous avez de meilleures photos individuelles par couleur, remplacez simplement les fichiers correspondants dans `src/assets/products/`.

## Pages disponibles
Accueil (/), Boutique (/boutique), Fiche produit (/produit/:id), Favoris (/favoris), Panier (/panier), Commande (/commande), Mes commandes (/commandes), Profil (/profil)
