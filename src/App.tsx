import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import MobileNav from './components/MobileNav'
import SearchOverlay from './components/SearchOverlay'
import Toast from './components/Toast'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Favorites from './pages/Favorites'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import MyOrders from './pages/MyOrders'
import Profile from './pages/Profile'

function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex-1 flex flex-col"
      >
        <div className="flex-1">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/boutique" element={<Shop />} />
            <Route path="/produit/:id" element={<ProductDetail />} />
            <Route path="/favoris" element={<Favorites />} />
            <Route path="/panier" element={<Cart />} />
            <Route path="/commande" element={<Checkout />} />
            <Route path="/commandes" element={<MyOrders />} />
            <Route path="/profil" element={<Profile />} />
          </Routes>
        </div>
        <Footer />
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <BrowserRouter>
      <Navbar onSearchClick={() => setSearchOpen(true)} />
      <AppRoutes />
      <MobileNav />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Toast />
    </BrowserRouter>
  )
}
