import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play, X, ShoppingBag } from 'lucide-react'
import { reels, getProduct, formatPrice } from '../lib/products'
import ColorSwatches from './ColorSwatches'
import { useCart } from '../store/useCart'
import { useToast } from '../store/useToast'

export default function ReelsSection() {
  const [activeReel, setActiveReel] = useState<string | null>(null)
  const reel = reels.find((r) => r.id === activeReel)
  const product = reel ? getProduct(reel.productId) : undefined
  const [color, setColor] = useState('')
  const addItem = useCart((s) => s.addItem)
  const showToast = useToast((s) => s.show)

  const openReel = (id: string, defaultColor: string) => {
    setActiveReel(id)
    setColor(defaultColor)
  }

  const buy = () => {
    if (!product) return
    addItem(product.id, color, 1)
    showToast(`✓ ${product.name} — ${color} ajouté au panier`)
    setActiveReel(null)
  }

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
      <div className="text-center mb-9">
        <h2 className="font-display text-3xl md:text-4xl">Scarf Life en mouvement ✦</h2>
        <p className="text-charcoal/60 text-sm mt-2">Nos foulards en situation, directement depuis Instagram.</p>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:grid md:grid-cols-4">
        {reels.map((r, i) => {
          const p = getProduct(r.productId)
          return (
            <motion.button
              key={r.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => openReel(r.id, p?.colors[0].name ?? '')}
              className="shrink-0 w-44 md:w-auto text-left group"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[9/16] bg-plum">
                <img
                  src={r.image}
                  alt={r.label}
                  className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-cream/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play size={16} className="text-plum ml-0.5" fill="currentColor" />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-cream text-sm font-medium truncate">{p?.name}</p>
                  <p className="text-cream/70 text-xs">Voir le produit</p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence>
        {reel && product && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-plum/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cream rounded-3xl overflow-hidden w-full max-w-3xl grid md:grid-cols-2 max-h-[90vh]"
            >
              <div className="relative aspect-[9/16] md:aspect-auto md:h-full">
                <img src={reel.image} alt={reel.label} className="w-full h-full object-cover" />
                <button
                  aria-label="Fermer"
                  onClick={() => setActiveReel(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-plum/60 text-cream flex items-center justify-center"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 md:p-7 flex flex-col overflow-y-auto">
                <h3 className="font-display text-2xl text-plum mb-1">{product.name}</h3>
                <p className="text-charcoal/60 text-sm mb-4">{formatPrice(product.price)}</p>

                <p className="text-xs uppercase tracking-wide text-charcoal/40 mb-2">Couleur : {color}</p>
                <ColorSwatches colors={product.colors} selected={color} onSelect={setColor} size="sm" />

                <div className="mt-auto pt-6 flex flex-col gap-2.5">
                  <button
                    onClick={buy}
                    className="bg-plum text-cream text-sm font-medium py-3 rounded-full flex items-center justify-center gap-2 hover:bg-plum-soft transition-colors"
                  >
                    <ShoppingBag size={16} /> Acheter ce modèle
                  </button>
                  <Link
                    to={`/produit/${product.id}`}
                    onClick={() => setActiveReel(null)}
                    className="text-center text-plum text-sm font-medium py-2 hover:underline"
                  >
                    Voir la fiche produit
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
