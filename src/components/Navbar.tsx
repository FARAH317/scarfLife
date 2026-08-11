import { NavLink, Link } from 'react-router-dom'
import { Search, Heart, ShoppingBag, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../store/useCart'
import { useFavorites } from '../store/useFavorites'

type Props = {
  onSearchClick: () => void
}

const navLinks = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/boutique', label: 'Boutique' },
  { to: '/boutique?filter=nouveautes', label: 'Nouveautés' },
  { to: '/boutique?filter=bestsellers', label: 'Best Sellers' },
]

export default function Navbar({ onSearchClick }: Props) {
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0))
  const favCount = useFavorites((s) => s.ids.length)

  return (
    <header className="hidden md:block sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-blush/60">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-plum tracking-wide flex items-center gap-1.5">
          Scarf Life
          <span className="sparkle text-base">✦</span>
        </Link>

        <nav className="flex items-center gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-sm tracking-wide font-medium transition-colors relative py-1 ${
                  isActive ? 'text-plum' : 'text-charcoal/70 hover:text-plum'
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-champagne"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-plum">
          <button aria-label="Rechercher" onClick={onSearchClick} className="hover:text-mauve transition-colors">
            <Search size={20} strokeWidth={1.6} />
          </button>
          <Link aria-label="Favoris" to="/favoris" className="relative hover:text-mauve transition-colors">
            <Heart size={20} strokeWidth={1.6} />
            <AnimatePresence>
              {favCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-dustyrose text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold"
                >
                  {favCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <Link aria-label="Panier" to="/panier" className="relative hover:text-mauve transition-colors">
            <ShoppingBag size={20} strokeWidth={1.6} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-plum text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <Link aria-label="Profil" to="/profil" className="hover:text-mauve transition-colors">
            <User size={20} strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </header>
  )
}
