import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { products } from '../lib/products'
import ProductGrid from '../components/ProductGrid'

type SortKey = 'recent' | 'price-asc' | 'price-desc' | 'popular'

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'recent', label: 'Plus récents' },
  { key: 'price-asc', label: 'Prix croissant' },
  { key: 'price-desc', label: 'Prix décroissant' },
  { key: 'popular', label: 'Les plus populaires' },
]

export default function Shop() {
  const [searchParams] = useSearchParams()
  const initialFilter = searchParams.get('filter')

  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('recent')
  const [onlyNew, setOnlyNew] = useState(initialFilter === 'nouveautes')
  const [onlyBest, setOnlyBest] = useState(initialFilter === 'bestsellers')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.colors.some((c) => c.name.toLowerCase().includes(q))
      )
    }
    if (onlyNew) list = list.filter((p) => p.isNew)
    if (onlyBest) list = list.filter((p) => p.isBestSeller)

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        list.sort((a, b) => b.reviews - a.reviews)
        break
      default:
        break
    }
    return list
  }, [query, sort, onlyNew, onlyBest])

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-14">
      <div className="text-center mb-8">
        <h1 className="font-display text-3xl md:text-4xl mb-2">Tous nos hijabs</h1>
        <p className="text-charcoal/60 text-sm">{filtered.length} modèle{filtered.length > 1 ? 's' : ''} disponible{filtered.length > 1 ? 's' : ''}</p>
      </div>

      <div className="max-w-md mx-auto mb-8">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un hijab..."
          className="w-full bg-ivory rounded-full px-5 py-3 text-sm text-plum placeholder:text-charcoal/40 outline-none focus:ring-2 focus:ring-mauve/40"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="flex items-center gap-2 text-sm font-medium text-plum border border-plum/25 px-4 py-2 rounded-full hover:bg-blush/40 transition-colors"
        >
          <SlidersHorizontal size={15} /> Filtres
        </button>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {sortOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setSort(opt.key)}
              className={`text-xs whitespace-nowrap px-3.5 py-2 rounded-full transition-colors ${
                sort === opt.key ? 'bg-plum text-cream' : 'bg-ivory text-charcoal/60 hover:bg-blush/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {showFilters && (
        <div className="mb-8 p-5 bg-ivory rounded-2xl flex flex-wrap items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="accent-plum w-4 h-4"
            />
            Nouveauté
          </label>
          <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
            <input
              type="checkbox"
              checked={onlyBest}
              onChange={(e) => setOnlyBest(e.target.checked)}
              className="accent-plum w-4 h-4"
            />
            Best Seller
          </label>
          {(onlyNew || onlyBest || query) && (
            <button
              onClick={() => {
                setOnlyNew(false)
                setOnlyBest(false)
                setQuery('')
              }}
              className="flex items-center gap-1 text-xs text-mauve hover:text-plum"
            >
              <X size={13} /> Réinitialiser
            </button>
          )}
        </div>
      )}

      <ProductGrid products={filtered} />
    </div>
  )
}
