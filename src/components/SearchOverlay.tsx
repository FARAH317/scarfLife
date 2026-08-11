import { useMemo, useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products, formatPrice } from '../lib/products'

type Props = {
  open: boolean
  onClose: () => void
}

const suggestions = ['hijab mauve', 'sultan', 'gris', 'nouveauté']

export default function SearchOverlay({ open, onClose }: Props) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 150)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q)) ||
        (q.includes('nouveaut') && p.isNew) ||
        (q.includes('best') && p.isBestSeller)
    )
  }, [query])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-plum/40 backdrop-blur-sm flex items-start justify-center px-4 pt-20 md:pt-32"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="bg-cream w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-blush/60">
              <Search size={19} className="text-plum shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un hijab..."
                className="flex-1 bg-transparent outline-none text-plum placeholder:text-charcoal/40 text-sm"
              />
              <button aria-label="Fermer" onClick={onClose} className="text-charcoal/50 hover:text-plum">
                <X size={19} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5">
              {!query.trim() && (
                <div>
                  <p className="text-xs uppercase tracking-wide text-charcoal/40 mb-3">Suggestions</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => setQuery(s)}
                        className="px-3.5 py-1.5 rounded-full bg-ivory text-sm text-plum hover:bg-blush transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query.trim() && results.length === 0 && (
                <div className="text-center py-10">
                  <p className="font-display text-lg text-plum mb-1">Nous n'avons rien trouvé pour cette recherche.</p>
                  <p className="text-sm text-charcoal/60">Essayez une autre couleur ou un autre modèle.</p>
                </div>
              )}

              {results.length > 0 && (
                <div className="flex flex-col gap-2">
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      to={`/produit/${p.id}`}
                      onClick={onClose}
                      className="flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-ivory transition-colors"
                    >
                      <img
                        src={p.colors[0].image}
                        alt={p.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-plum">{p.name}</p>
                        <p className="text-xs text-charcoal/60">{formatPrice(p.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
