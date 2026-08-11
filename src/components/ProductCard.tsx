import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Product } from '../lib/products'
import { formatPrice } from '../lib/products'
import { useFavorites } from '../store/useFavorites'
import { useCart } from '../store/useCart'
import { useToast } from '../store/useToast'

type Props = {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
  const [colorIdx, setColorIdx] = useState(0)
  const isFavorite = useFavorites((s) => s.isFavorite(product.id))
  const toggleFavorite = useFavorites((s) => s.toggle)
  const addItem = useCart((s) => s.addItem)
  const showToast = useToast((s) => s.show)

  const color = product.colors[colorIdx]
  const secondImage = product.images[1] ?? product.images[0]

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const nowFav = toggleFavorite(product.id)
    showToast(nowFav ? '♡ Ajouté à vos favoris' : 'Retiré de vos favoris')
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product.id, color.name, 1)
    showToast(`✓ ${product.name} — ${color.name} ajouté au panier`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3), ease: 'easeOut' }}
      className="group"
    >
      <Link to={`/produit/${product.id}`} className="block">
        <div className="relative rounded-3xl overflow-hidden bg-ivory aspect-[3/4]">
          <img
            src={color.image}
            alt={`${product.name} — ${color.name}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
          />
          <img
            src={secondImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-700 group-hover:scale-100"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-white/90 text-plum text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full">
                Nouveau
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-plum/90 text-cream text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full">
                Best Seller
              </span>
            )}
          </div>

          <button
            aria-label="Ajouter aux favoris"
            aria-pressed={isFavorite}
            onClick={handleFavorite}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 backdrop-blur flex items-center justify-center hover:bg-white transition-colors"
          >
            <motion.span whileTap={{ scale: 1.4 }} transition={{ duration: 0.25 }}>
              <Heart
                size={17}
                strokeWidth={1.8}
                className={isFavorite ? 'fill-dustyrose text-dustyrose' : 'text-plum'}
              />
            </motion.span>
          </button>

          <button
            onClick={handleQuickAdd}
            className="absolute bottom-3 left-3 right-3 bg-plum text-cream text-sm font-medium py-2.5 rounded-full flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
          >
            <Plus size={15} /> Ajout rapide
          </button>
        </div>

        <div className="mt-3.5 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-base text-plum">{product.name}</h3>
            <p className="text-sm text-charcoal/60 mt-0.5">{formatPrice(product.price)}</p>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5" onClick={(e) => e.preventDefault()}>
          {product.colors.slice(0, 6).map((c, i) => (
            <button
              key={c.name}
              aria-label={c.name}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setColorIdx(i)
              }}
              className={`w-3.5 h-3.5 rounded-full transition-all ${
                i === colorIdx ? 'ring-1.5 ring-offset-1 ring-mauve scale-110' : ''
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
          {product.colors.length > 6 && (
            <span className="text-[10px] text-charcoal/50 ml-0.5">+{product.colors.length - 6}</span>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
