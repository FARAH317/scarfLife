import { NavLink } from 'react-router-dom'
import { Home, Grid2x2, Heart, ShoppingBag, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../store/useCart'
import { useFavorites } from '../store/useFavorites'

const items = [
  { to: '/', icon: Home, label: 'Accueil', end: true },
  { to: '/boutique', icon: Grid2x2, label: 'Boutique' },
  { to: '/favoris', icon: Heart, label: 'Favoris' },
  { to: '/panier', icon: ShoppingBag, label: 'Panier' },
  { to: '/profil', icon: User, label: 'Profil' },
]

export default function MobileNav() {
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0))
  const favCount = useFavorites((s) => s.ids.length)

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-t border-blush/60 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16">
        {items.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-0.5 w-14 py-1 ${
                isActive ? 'text-plum' : 'text-charcoal/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon size={21} strokeWidth={isActive ? 2 : 1.6} />
                  <AnimatePresence>
                    {label === 'Favoris' && favCount > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1.5 -right-2 bg-dustyrose text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-semibold"
                      >
                        {favCount}
                      </motion.span>
                    )}
                    {label === 'Panier' && cartCount > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1.5 -right-2 bg-plum text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-semibold"
                      >
                        {cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <span className="text-[10px] font-medium tracking-wide">{label}</span>
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-dot"
                    className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-champagne"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
