import sultanGroup1 from '../assets/products/sultan-1.jpg'
import sultanGroup2 from '../assets/products/sultan-2.jpg'
import sultanGroup3 from '../assets/products/sultan-3.jpg'

import voileBlack from '../assets/products/voile-black.jpg'
import voileNavy from '../assets/products/voile-navy.jpg'
import voileGraceBlue from '../assets/products/voile-graceblue.jpg'
import voileBlue from '../assets/products/voile-blue.jpg'

import essentielA from '../assets/products/essentiel-group-a.jpg'
import essentielB from '../assets/products/essentiel-group-b.jpg'
import essentielC from '../assets/products/essentiel-group-c.jpg'
import essentielD from '../assets/products/essentiel-group-d.jpg'
import essentielE from '../assets/products/essentiel-group-e.jpg'

import printPrune from '../assets/products/print-prune.jpg'
import printMenthe from '../assets/products/print-menthe.jpg'
import printTerracotta from '../assets/products/print-terracotta.jpg'

import lifestyleMauve from '../assets/lifestyle/lifestyle-mauve.jpg'
import lifestyleCream from '../assets/lifestyle/lifestyle-cream.jpg'
import lifestyleNavy from '../assets/lifestyle/lifestyle-navy.jpg'
import lifestyleBeige from '../assets/lifestyle/lifestyle-beige.jpg'
import lifestylePlum from '../assets/lifestyle/lifestyle-plum.jpg'
import shadeChart from '../assets/lifestyle/shade-chart.jpg'

export type ProductColor = {
  name: string
  hex: string
  image: string
}

export type Product = {
  id: string
  name: string
  price: number
  description: string
  material: string
  dimensions: string
  care: string
  delivery: string
  images: string[]
  colors: ProductColor[]
  category: 'voile' | 'coton' | 'imprime'
  isNew: boolean
  isBestSeller: boolean
  stock: number
  rating: number
  reviews: number
}

export const products: Product[] = [
  {
    id: 'sultan',
    name: 'Sultan',
    price: 1500,
    description:
      "Un foulard intemporel en coton organique, doux au toucher et fluide au drapé. Le modèle Sultan se décline dans une palette généreuse de teintes, du rose poudré au bordeaux profond, pour accompagner chacun de vos looks avec élégance.",
    material: '100% coton organique (Organik Pamuk Şal)',
    dimensions: '180 x 90 cm',
    care: "Lavage à la main à l'eau froide, séchage à plat, repassage à basse température.",
    delivery: 'Expédié sous 24 à 48h vers toutes les wilayas.',
    images: [sultanGroup1, sultanGroup2, sultanGroup3],
    category: 'coton',
    isNew: false,
    isBestSeller: true,
    stock: 24,
    rating: 4.8,
    reviews: 132,
    colors: [
      { name: 'Gris', hex: '#B7ABA6', image: sultanGroup1 },
      { name: 'Rose clair', hex: '#DCC0C2', image: sultanGroup1 },
      { name: 'Bordeaux', hex: '#5A2A30', image: sultanGroup1 },
      { name: 'Vieux rose', hex: '#B98C93', image: sultanGroup1 },
      { name: 'Marron foncé', hex: '#3B2621', image: sultanGroup2 },
      { name: 'Grenat', hex: '#5C2530', image: sultanGroup2 },
      { name: 'Beige', hex: '#CBB79E', image: sultanGroup2 },
      { name: 'Olive', hex: '#6B5A3A', image: sultanGroup2 },
      { name: 'Noir', hex: '#1C1A1B', image: sultanGroup3 },
      { name: 'Blanc', hex: '#F3EFE9', image: sultanGroup3 },
      { name: 'Rouge', hex: '#7C1F26', image: sultanGroup3 },
      { name: 'Rouge foncé', hex: '#5C161C', image: sultanGroup3 },
    ],
  },
  {
    id: 'organaza',
    name: 'Organaza',
    price: 2200,
    description:
      "Un voile léger et vaporeux en mousseline froissée, à la texture délicate et au tombé aérien. Brise de Soie sublime chaque tenue d'une touche de douceur satinée, disponible dans des teintes profondes et intemporelles.",
    material: 'Mousseline froissée effet soie',
    dimensions: '190 x 85 cm',
    care: "Lavage délicat à la main, ne pas essorer, sécher à l'ombre.",
    delivery: 'Expédié sous 24 à 48h vers toutes les wilayas.',
    images: [voileBlack, voileNavy, voileGraceBlue, voileBlue],
    category: 'voile',
    isNew: true,
    isBestSeller: false,
    stock: 16,
    rating: 4.9,
    reviews: 58,
    colors: [
      { name: 'Noir', hex: '#15130F', image: voileBlack },
      { name: 'Bleu marine', hex: '#232C42', image: voileNavy },
      { name: 'Bleu gris', hex: '#8695A3', image: voileGraceBlue },
      { name: 'Bleu jean', hex: '#6C87A8', image: voileBlue },
    ],
  },
  {
    id: 'essentiel',
    name: 'Essentiel',
    price: 1300,
    description:
      "Le foulard du quotidien, en twill de coton fluide et léger. Coupe intemporelle, tombé impeccable, disponible dans une large palette de teintes pour composer un look différent chaque jour.",
    material: '100% coton twill',
    dimensions: '180 x 90 cm',
    care: "Lavage à la main à l'eau froide, séchage à plat, repassage à basse température.",
    delivery: 'Expédié sous 24 à 48h vers toutes les wilayas.',
    images: [essentielA, essentielB, essentielC, essentielD, essentielE],
    category: 'coton',
    isNew: true,
    isBestSeller: true,
    stock: 40,
    rating: 4.9,
    reviews: 87,
    colors: [
      { name: 'Bordeaux', hex: '#6B1F2A', image: essentielA },
      { name: 'Noir', hex: '#1C1A1B', image: essentielA },
      { name: 'Écru', hex: '#EDE6D6', image: essentielA },
      { name: 'Olive', hex: '#6B6B3A', image: essentielB },
      { name: 'Gris clair', hex: '#B9B6AE', image: essentielB },
      { name: 'Vert kaki', hex: '#6E7A56', image: essentielB },
      { name: 'Moutarde', hex: '#A98A1F', image: essentielB },
      { name: 'Sable', hex: '#D8CFC0', image: essentielC },
      { name: 'Ivoire', hex: '#EDE8DD', image: essentielC },
      { name: 'Cognac', hex: '#6E4526', image: essentielC },
      { name: 'Taupe mauve', hex: '#8B6F6F', image: essentielD },
      { name: 'Camel', hex: '#A9825F', image: essentielD },
      { name: 'Prune poussière', hex: '#7A5D6B', image: essentielD },
      { name: 'Bleu jean', hex: '#3E6A99', image: essentielE },
      { name: 'Marine', hex: '#1E2A44', image: essentielE },
      { name: 'Bleu ciel', hex: '#A9C4DD', image: essentielE },
    ],
  },
  {
    id: 'aquarelle',
    name: 'Aquarelle',
    price: 1900,
    description:
      "Un foulard fluide à motif aquarelle, aux teintes fondues comme peintes à la main. Une pièce forte pour sublimer une tenue sobre ou accompagner une silhouette monochrome.",
    material: 'Viscose fluide imprimée',
    dimensions: '180 x 90 cm',
    care: "Lavage délicat à la main, ne pas essorer, sécher à l'ombre, repassage à basse température.",
    delivery: 'Expédié sous 24 à 48h vers toutes les wilayas.',
    images: [printPrune, printMenthe, printTerracotta],
    category: 'imprime',
    isNew: true,
    isBestSeller: false,
    stock: 12,
    rating: 4.9,
    reviews: 21,
    colors: [
      { name: 'Prune aquarelle', hex: '#8B2D6B', image: printPrune },
      { name: 'Menthe florale', hex: '#8FB0A4', image: printMenthe },
      { name: 'Terracotta marbré', hex: '#B5615B', image: printTerracotta },
    ],
  },
]

export const collections = [
  { id: 'couleurs-douces', label: 'Couleurs douces', image: lifestyleMauve },
  { id: 'nouveautes', label: 'Nouveautés', image: lifestyleCream },
  { id: 'tons-profonds', label: 'Tons profonds', image: lifestyleNavy },
  { id: 'teintes-neutres', label: 'Teintes neutres', image: lifestyleBeige },
  { id: 'collection-du-moment', label: 'Collection du moment', image: lifestylePlum },
]

export const lifestyleImages = {
  mauve: lifestyleMauve,
  cream: lifestyleCream,
  navy: lifestyleNavy,
  beige: lifestyleBeige,
  plum: lifestylePlum,
  shadeChart,
}

export const reels = [
  { id: 'reel-sultan', productId: 'sultan', image: sultanGroup1, label: 'Sultan — Vieux rose' },
  { id: 'reel-brise', productId: 'brise-soie', image: voileNavy, label: 'Brise de Soie — Bleu marine' },
  { id: 'reel-essentiel', productId: 'essentiel', image: essentielD, label: 'Essentiel — Prune poussière' },
  { id: 'reel-aquarelle', productId: 'aquarelle', image: printPrune, label: 'Aquarelle — Prune aquarelle' },
]

export function formatPrice(price: number) {
  return `${price.toLocaleString('fr-FR')} DA`
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}
