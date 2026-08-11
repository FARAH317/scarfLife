import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../store/useCart'
import { getProduct, formatPrice } from '../lib/products'

const DELIVERY_FEE = 500

export default function Cart() {
  const items = useCart((s) => s.items)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const removeItem = useCart((s) => s.removeItem)
  const navigate = useNavigate()

  const enriched = items.flatMap((item) => {
    const product = getProduct(item.productId)
    if (!product) return []
    const color = product.colors.find((c) => c.name === item.colorName) ?? product.colors[0]
    return [{ ...item, product, color }]
  })

  const subtotal = enriched.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const delivery = enriched.length > 0 ? DELIVERY_FEE : 0
  const total = subtotal + delivery

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 py-10 md:py-14 pb-28 md:pb-14">
      <h1 className="font-display text-3xl md:text-4xl text-center mb-9">Mon panier</h1>

      {enriched.length === 0 ? (
        <div className="text-center py-16">
          <p className="sparkle text-2xl mb-3">✦</p>
          <p className="font-display text-xl text-plum mb-1.5">Votre panier est vide ✦</p>
          <p className="text-sm text-charcoal/60 mb-6">Ajoutez vos hijabs préférés pour les retrouver ici.</p>
          <Link
            to="/boutique"
            className="inline-block bg-plum text-cream text-sm font-medium px-7 py-3 rounded-full hover:bg-plum-soft transition-colors"
          >
            Continuer mes achats
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 flex flex-col gap-4">
            <AnimatePresence>
              {enriched.map((item) => (
                <motion.div
                  key={item.productId + item.colorName}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-4 bg-ivory rounded-2xl p-3.5"
                >
                  <img
                    src={item.color.image}
                    alt={item.product.name}
                    className="w-20 h-24 md:w-24 md:h-28 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg text-plum">{item.product.name}</h3>
                        <p className="text-xs text-charcoal/50">Couleur : {item.colorName}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.colorName)}
                        aria-label="Retirer du panier"
                        className="text-charcoal/40 hover:text-[#A14848] p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-3 bg-cream rounded-full px-3 py-1.5">
                        <button
                          aria-label="Diminuer"
                          onClick={() => updateQuantity(item.productId, item.colorName, item.quantity - 1)}
                          className="text-plum hover:text-mauve"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-4 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          aria-label="Augmenter"
                          onClick={() => updateQuantity(item.productId, item.colorName, item.quantity + 1)}
                          className="text-plum hover:text-mauve"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="font-display text-plum">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/boutique" className="text-sm text-plum hover:text-mauve mt-2 self-start">
              ← Continuer mes achats
            </Link>
          </div>

          <div className="bg-ivory rounded-3xl p-6 h-fit sticky top-24">
            <h2 className="font-display text-xl text-plum mb-5">Résumé</h2>
            <div className="flex items-center justify-between text-sm text-charcoal/70 mb-2.5">
              <span>Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-charcoal/70 mb-4">
              <span>Livraison</span>
              <span>{formatPrice(delivery)}</span>
            </div>
            <div className="flex items-center justify-between font-display text-lg text-plum border-t border-blush/60 pt-4 mb-6">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button
              onClick={() => navigate('/commande')}
              className="w-full bg-plum text-cream text-sm font-medium py-3.5 rounded-full hover:bg-plum-soft transition-colors"
            >
              Passer la commande
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
