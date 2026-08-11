import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Star, Minus, Plus, ChevronDown } from 'lucide-react'
import { getProduct, formatPrice } from '../lib/products'
import ColorSwatches from '../components/ColorSwatches'
import { useCart } from '../store/useCart'
import { useFavorites } from '../store/useFavorites'
import { useToast } from '../store/useToast'

const accordions = (p: NonNullable<ReturnType<typeof getProduct>>) => [
  { title: 'Description', content: p.description },
  { title: 'Matière', content: p.material },
  { title: 'Dimensions', content: p.dimensions },
  { title: "Conseils d'entretien", content: p.care },
  { title: 'Livraison', content: p.delivery },
  { title: 'Disponibilité', content: p.stock > 0 ? `${p.stock} en stock` : 'Rupture de stock' },
]

export default function ProductDetail() {
  const { id } = useParams()
  const product = id ? getProduct(id) : undefined

  const [selectedColor, setSelectedColor] = useState<string>('')
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<string | null>('Description')
  const [colorError, setColorError] = useState(false)

  const addItem = useCart((s) => s.addItem)
  const isFavorite = useFavorites((s) => (product ? s.isFavorite(product.id) : false))
  const toggleFavorite = useFavorites((s) => s.toggle)
  const showToast = useToast((s) => s.show)

  if (!id || !product) return <Navigate to="/boutique" replace />

  const color = product.colors.find((c) => c.name === selectedColor)
  const galleryImages = color ? [color.image, ...product.images.filter((i) => i !== color.image)] : product.images

  const handleAddToCart = (buyNow = false) => {
    if (!selectedColor) {
      setColorError(true)
      return
    }
    addItem(product.id, selectedColor, quantity)
    showToast(`✓ ${product.name} — ${selectedColor} ajouté au panier`)
    if (buyNow) {
      window.location.href = '/panier'
    }
  }

  const handleFavorite = () => {
    const now = toggleFavorite(product.id)
    showToast(now ? '♡ Ajouté à vos favoris' : 'Retiré de vos favoris')
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 md:py-14 pb-28 md:pb-14">
      <nav className="text-xs text-charcoal/50 mb-6 flex items-center gap-1.5">
        <Link to="/" className="hover:text-plum">Accueil</Link> /
        <Link to="/boutique" className="hover:text-plum">Boutique</Link> /
        <span className="text-plum">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 md:gap-16">
        {/* Gallery */}
        <div>
          <motion.div
            key={galleryImages[activeImage]}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl overflow-hidden aspect-[4/5] bg-ivory mb-4"
          >
            <img
              src={galleryImages[Math.min(activeImage, galleryImages.length - 1)]}
              alt={`${product.name}${color ? ' — ' + color.name : ''}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="flex gap-3">
            {galleryImages.map((img, i) => (
              <button
                key={img + i}
                onClick={() => setActiveImage(i)}
                className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden shrink-0 transition-all ${
                  activeImage === i ? 'ring-2 ring-mauve' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-3xl md:text-4xl mb-2">{product.name}</h1>
            <button
              aria-label="Ajouter aux favoris"
              onClick={handleFavorite}
              className="w-11 h-11 rounded-full bg-ivory flex items-center justify-center shrink-0 hover:bg-blush/50 transition-colors"
            >
              <Heart size={19} className={isFavorite ? 'fill-dustyrose text-dustyrose' : 'text-plum'} />
            </button>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5 text-champagne">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill={i < Math.round(product.rating) ? 'currentColor' : 'none'}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-xs text-charcoal/50">
              {product.rating} ({product.reviews} avis)
            </span>
          </div>

          <p className="font-display text-2xl text-plum mb-5">{formatPrice(product.price)}</p>

          <p className="text-charcoal/70 text-sm leading-relaxed mb-7 max-w-md">{product.description}</p>

          <div className="mb-7">
            <p className="text-xs uppercase tracking-wide text-charcoal/40 mb-3">
              Choisissez votre couleur
              {selectedColor && <span className="text-plum normal-case ml-1.5">— {selectedColor}</span>}
            </p>
            <ColorSwatches
              colors={product.colors}
              selected={selectedColor}
              onSelect={(name) => {
                setSelectedColor(name)
                setColorError(false)
                setActiveImage(0)
              }}
            />
            <AnimatePresence>
              {colorError && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-[#A14848] mt-2.5"
                >
                  Veuillez choisir une couleur.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="mb-7">
            <p className="text-xs uppercase tracking-wide text-charcoal/40 mb-3">Quantité</p>
            <div className="inline-flex items-center gap-4 bg-ivory rounded-full px-4 py-2">
              <button
                aria-label="Diminuer la quantité"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-plum hover:text-mauve"
              >
                <Minus size={16} />
              </button>
              <span className="w-5 text-center font-medium">{quantity}</span>
              <button
                aria-label="Augmenter la quantité"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="text-plum hover:text-mauve"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-2.5">
            <button
              onClick={() => handleAddToCart(false)}
              className="w-full bg-ivory text-plum border border-plum/25 text-sm font-medium py-3.5 rounded-full hover:bg-blush/40 transition-colors"
            >
              Ajouter au panier
            </button>
            <button
              onClick={() => handleAddToCart(true)}
              className="w-full bg-plum text-cream text-sm font-medium py-3.5 rounded-full hover:bg-plum-soft transition-colors"
            >
              Commander maintenant
            </button>
          </div>

          <div className="mt-9 border-t border-blush/60">
            {accordions(product).map((item) => (
              <div key={item.title} className="border-b border-blush/60">
                <button
                  onClick={() => setOpenAccordion(openAccordion === item.title ? null : item.title)}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="text-sm font-medium text-plum">{item.title}</span>
                  <ChevronDown
                    size={16}
                    className={`text-charcoal/50 transition-transform ${openAccordion === item.title ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openAccordion === item.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-charcoal/65 pb-4 leading-relaxed">{item.content}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky mobile purchase bar */}
      <div className="md:hidden fixed bottom-16 left-0 right-0 bg-cream/95 backdrop-blur-md border-t border-blush/60 px-4 py-3 flex items-center gap-3 z-40">
        <span className="font-display text-lg text-plum shrink-0">{formatPrice(product.price)}</span>
        <button
          onClick={() => handleAddToCart(false)}
          className="flex-1 bg-plum text-cream text-sm font-medium py-3 rounded-full"
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  )
}
