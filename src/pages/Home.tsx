import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import CategorySection from '../components/CategorySection'
import ProductGrid from '../components/ProductGrid'
import ReelsSection from '../components/ReelsSection'
import { products } from '../lib/products'

export default function Home() {
  return (
    <div>
      <Hero />
      <CategorySection />

      <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="flex items-end justify-between mb-9">
          <div>
            <h2 className="font-display text-3xl md:text-4xl mb-1.5">Nos incontournables ✦</h2>
            <p className="text-charcoal/60 text-sm">Les modèles préférés de notre communauté.</p>
          </div>
          <Link
            to="/boutique"
            className="hidden md:block text-sm font-medium text-plum hover:text-mauve transition-colors shrink-0"
          >
            Tout voir →
          </Link>
        </div>
        <ProductGrid products={products} />
        <div className="text-center mt-10 md:hidden">
          <Link
            to="/boutique"
            className="inline-block border border-plum/30 text-plum text-sm font-medium px-7 py-3 rounded-full hover:bg-blush/50 transition-colors"
          >
            Voir toute la boutique
          </Link>
        </div>
      </section>

      <ReelsSection />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 md:px-8 py-16 text-center"
      >
        <p className="sparkle text-2xl mb-3">✦</p>
        <h2 className="font-display text-2xl md:text-3xl text-balance mb-3">
          Scarf Life n'est pas seulement une boutique de hijabs.
        </h2>
        <p className="text-charcoal/60 max-w-lg mx-auto">
          C'est une expérience mode et féminine, pensée pour sublimer chaque style, chaque jour.
        </p>
      </motion.section>
    </div>
  )
}
