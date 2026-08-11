import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, ShoppingBag } from 'lucide-react'
import { useFavorites } from '../store/useFavorites'
import { useCart } from '../store/useCart'
import { useToast } from '../store/useToast'
import { getProduct, formatPrice } from '../lib/products'

export default function Favorites() {
  const ids = useFavorites((s) => s.ids)
  const remove = useFavorites((s) => s.remove)
  const addItem = useCart((s) => s.addItem)
  const showToast = useToast((s) => s.show)

  const items = ids.map((id) => getProduct(id)).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[]

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-8 py-10 md:py-14 pb-28 md:pb-14">
      <h1 className="font-display text-3xl md:text-4xl text-center mb-9">Mes favoris ♡</h1>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="sparkle text-2xl mb-3">✦</p>
          <p className="font-display text-xl text-plum mb-1.5">Votre sélection est encore vide ✦</p>
          <p className="text-sm text-charcoal/60 mb-6">Ajoutez vos coups de cœur ici pour les retrouver facilement.</p>
          <Link
            to="/boutique"
            className="inline-block bg-plum text-cream text-sm font-medium px-7 py-3 rounded-full hover:bg-plum-soft transition-colors"
          >
            Découvrir la boutique
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {items.map((p) => {
              const color = p.colors[0]
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-4 bg-ivory rounded-2xl p-3.5"
                >
                  <Link to={`/produit/${p.id}`} className="shrink-0">
                    <img src={color.image} alt={p.name} className="w-20 h-24 md:w-24 md:h-28 rounded-xl object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/produit/${p.id}`}>
                      <h3 className="font-display text-lg text-plum">{p.name}</h3>
                    </Link>
                    <p className="text-sm text-charcoal/60 mb-1.5">{formatPrice(p.price)}</p>
                    <p className="text-xs text-charcoal/50 mb-2.5">Couleur : {color.name}</p>
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => {
                          addItem(p.id, color.name, 1)
                          showToast(`✓ ${p.name} — ${color.name} ajouté au panier`)
                        }}
                        className="flex items-center gap-1.5 bg-plum text-cream text-xs font-medium px-4 py-2 rounded-full hover:bg-plum-soft transition-colors"
                      >
                        <ShoppingBag size={13} /> Ajouter au panier
                      </button>
                      <button
                        onClick={() => {
                          remove(p.id)
                          showToast('Retiré de vos favoris')
                        }}
                        aria-label="Retirer des favoris"
                        className="text-charcoal/40 hover:text-[#A14848] p-2"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
