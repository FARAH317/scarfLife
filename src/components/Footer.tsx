import { Truck, CreditCard, Heart, Sparkles as SparklesIcon, AtSign } from 'lucide-react'
import { lifestyleImages } from '../lib/products'

const trust = [
  { icon: Truck, text: 'Livraison dans toutes les wilayas' },
  { icon: CreditCard, text: 'Plusieurs moyens de paiement' },
  { icon: Heart, text: 'Des modèles choisis avec soin' },
  { icon: SparklesIcon, text: 'Une boutique pensée pour vous' },
]

export default function Footer() {
  return (
    <footer className="mt-24 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12 border-t border-blush/70">
          {trust.map(({ icon: Icon, text }) => (
            <div key={text} className="flex flex-col items-center text-center gap-2.5 px-2">
              <Icon size={22} strokeWidth={1.5} className="text-champagne" />
              <p className="text-xs text-charcoal/70 leading-snug">{text}</p>
            </div>
          ))}
        </div>

        <div className="relative rounded-3xl overflow-hidden mb-14">
          <img
            src={lifestyleImages.plum}
            alt="Scarf Life — ambiance Instagram"
            className="w-full h-48 md:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/20 to-transparent flex flex-col items-center justify-end pb-8 text-center px-4">
            <p className="font-display text-2xl text-cream mb-1">Follow the Scarf Life mood 🎀</p>
            <p className="text-cream/85 text-sm mb-4">@scarf_life16</p>
            <a
              href="https://instagram.com/scarf_life16"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-cream text-plum text-sm font-medium px-5 py-2.5 rounded-full hover:bg-white transition-colors"
            >
              <AtSign size={16} /> Nous suivre sur Instagram
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pb-10 text-xs text-charcoal/50 border-t border-blush/70 pt-6">
          <p className="font-display text-lg text-plum">Scarf Life ✦</p>
          <p>© 2026 Scarf Life — @scarf_life16. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
