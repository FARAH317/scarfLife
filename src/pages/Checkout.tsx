import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, MapPin, Wallet, CreditCard, Landmark, CheckCircle2 } from 'lucide-react'
import { useCart } from '../store/useCart'
import { useOrders } from '../store/useOrders'
import { useProfile } from '../store/useProfile'
import { getProduct, formatPrice } from '../lib/products'

const DELIVERY_FEE = 500

const paymentMethods = [
  { id: 'livraison', label: 'Paiement à la livraison', icon: Wallet },
  { id: 'baridimob', label: 'Baridi Mob', icon: Landmark },
  { id: 'ccp', label: 'CCP', icon: Landmark },
  { id: 'visa', label: 'Carte Visa', icon: CreditCard },
]

export default function Checkout() {
  const items = useCart((s) => s.items)
  const clearCart = useCart((s) => s.clearCart)
  const addOrder = useOrders((s) => s.addOrder)
  const profile = useProfile((s) => s.profile)

  const enriched = items.flatMap((item) => {
    const product = getProduct(item.productId)
    if (!product) return []
    const color = product.colors.find((c) => c.name === item.colorName) ?? product.colors[0]
    return [{ ...item, product, color }]
  })

  const subtotal = enriched.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const total = subtotal + (enriched.length > 0 ? DELIVERY_FEE : 0)

  const [form, setForm] = useState({
    nom: profile.nom,
    prenom: profile.prenom,
    telephone: profile.telephone,
    wilaya: profile.wilaya,
    commune: profile.commune,
    adresse: profile.adresse,
    note: '',
  })
  const [deliveryOption, setDeliveryOption] = useState<'domicile' | 'point'>('domicile')
  const [payment, setPayment] = useState('livraison')
  const [confirmedOrder, setConfirmedOrder] = useState<ReturnType<typeof useOrders.getState>['orders'][number] | null>(null)

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }))

  const handleConfirm = () => {
    if (enriched.length === 0) return
    const order = {
      id: `SL-${1000 + Math.floor(Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      items,
      total,
      status: 'Confirmée' as const,
      customer: {
        nom: form.nom,
        prenom: form.prenom,
        telephone: form.telephone,
        wilaya: form.wilaya,
        commune: form.commune,
        adresse: form.adresse,
      },
      paymentMethod: paymentMethods.find((p) => p.id === payment)?.label ?? '',
    }
    addOrder(order)
    setConfirmedOrder(order)
    clearCart()
  }

  if (confirmedOrder) {
    return (
      <div className="max-w-lg mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <CheckCircle2 size={52} className="text-champagne mx-auto mb-5" strokeWidth={1.3} />
          <h1 className="font-display text-3xl mb-2">Commande confirmée ✦</h1>
          <p className="text-charcoal/60 mb-8">Merci pour votre confiance.</p>

          <div className="bg-ivory rounded-2xl p-6 text-left mb-8">
            <div className="flex justify-between text-sm mb-2.5">
              <span className="text-charcoal/60">Numéro de commande</span>
              <span className="font-medium text-plum">{confirmedOrder.id}</span>
            </div>
            <div className="flex justify-between text-sm mb-2.5">
              <span className="text-charcoal/60">Total</span>
              <span className="font-medium text-plum">{formatPrice(confirmedOrder.total)}</span>
            </div>
            <div className="flex justify-between text-sm mb-2.5">
              <span className="text-charcoal/60">Livraison</span>
              <span className="font-medium text-plum">{confirmedOrder.customer.wilaya}, {confirmedOrder.customer.commune}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-charcoal/60">Statut</span>
              <span className="font-medium text-plum">{confirmedOrder.status}</span>
            </div>
          </div>

          <Link
            to="/commandes"
            className="inline-block bg-plum text-cream text-sm font-medium px-7 py-3.5 rounded-full hover:bg-plum-soft transition-colors"
          >
            Suivre ma commande
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 py-10 md:py-14 pb-28 md:pb-14">
      <h1 className="font-display text-3xl md:text-4xl text-center mb-9">Finaliser ma commande</h1>

      {enriched.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-charcoal/60 mb-6">Votre panier est vide.</p>
          <Link to="/boutique" className="text-plum font-medium hover:text-mauve">
            Découvrir la boutique →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 flex flex-col gap-8">
            <div>
              <h2 className="font-display text-xl text-plum mb-4">Informations de livraison</h2>
              <div className="grid grid-cols-2 gap-3.5">
                <Field label="Nom" value={form.nom} onChange={(v) => update('nom', v)} />
                <Field label="Prénom" value={form.prenom} onChange={(v) => update('prenom', v)} />
                <Field label="Téléphone" value={form.telephone} onChange={(v) => update('telephone', v)} className="col-span-2" />
                <Field label="Wilaya" value={form.wilaya} onChange={(v) => update('wilaya', v)} />
                <Field label="Commune" value={form.commune} onChange={(v) => update('commune', v)} />
                <Field label="Adresse" value={form.adresse} onChange={(v) => update('adresse', v)} className="col-span-2" />
                <div className="col-span-2">
                  <label className="text-xs uppercase tracking-wide text-charcoal/40 mb-1.5 block">
                    Remarque / note de commande
                  </label>
                  <textarea
                    value={form.note}
                    onChange={(e) => update('note', e.target.value)}
                    rows={2}
                    className="w-full bg-ivory rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-mauve/40 resize-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl text-plum mb-4">Livraison</h2>
              <div className="flex flex-col gap-2.5">
                <RadioCard
                  icon={Home}
                  label="Livraison à domicile"
                  selected={deliveryOption === 'domicile'}
                  onSelect={() => setDeliveryOption('domicile')}
                />
                <RadioCard
                  icon={MapPin}
                  label="Point de livraison"
                  selected={deliveryOption === 'point'}
                  onSelect={() => setDeliveryOption('point')}
                />
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl text-plum mb-4">Moyen de paiement</h2>
              <div className="grid grid-cols-2 gap-2.5">
                {paymentMethods.map((m) => (
                  <RadioCard
                    key={m.id}
                    icon={m.icon}
                    label={m.label}
                    selected={payment === m.id}
                    onSelect={() => setPayment(m.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-ivory rounded-3xl p-6 h-fit sticky top-24">
            <h2 className="font-display text-xl text-plum mb-5">Résumé de la commande</h2>
            <div className="flex flex-col gap-3 mb-5 max-h-56 overflow-y-auto pr-1">
              {enriched.map((item) => (
                <div key={item.productId + item.colorName} className="flex items-center gap-3">
                  <img src={item.color.image} alt={item.product.name} className="w-12 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-plum truncate">{item.product.name}</p>
                    <p className="text-xs text-charcoal/50">{item.colorName} × {item.quantity}</p>
                  </div>
                  <p className="text-sm text-charcoal/70 shrink-0">{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm text-charcoal/70 mb-2.5 border-t border-blush/60 pt-4">
              <span>Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-charcoal/70 mb-4">
              <span>Livraison</span>
              <span>{formatPrice(DELIVERY_FEE)}</span>
            </div>
            <div className="flex items-center justify-between font-display text-lg text-plum border-t border-blush/60 pt-4 mb-6">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button
              onClick={handleConfirm}
              className="w-full bg-plum text-cream text-sm font-medium py-3.5 rounded-full hover:bg-plum-soft transition-colors"
            >
              Confirmer ma commande
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  className = '',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  className?: string
}) {
  return (
    <div className={className}>
      <label className="text-xs uppercase tracking-wide text-charcoal/40 mb-1.5 block">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-ivory rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-mauve/40"
      />
    </div>
  )
}

function RadioCard({
  icon: Icon,
  label,
  selected,
  onSelect,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>
  label: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm text-left transition-colors ${
        selected ? 'bg-plum text-cream' : 'bg-ivory text-charcoal/70 hover:bg-blush/40'
      }`}
    >
      <Icon size={16} strokeWidth={1.6} />
      {label}
    </button>
  )
}
