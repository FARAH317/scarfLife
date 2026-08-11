import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Sparkles from './Sparkles'
import RibbonDivider from './RibbonDivider'
import { lifestyleImages } from '../lib/products'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 md:pt-14 pb-14 md:pb-20">
      <Sparkles />
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 md:order-1 text-center md:text-left"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-mauve font-semibold mb-4">
            Édition Coton &amp; Voile ✦
          </p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.08] text-balance mb-5">
            Votre style,<br />votre foulard,<br />
            <span className="italic text-mauve">votre histoire.</span>
          </h1>
          <p className="text-charcoal/70 text-base md:text-lg max-w-md mx-auto md:mx-0 mb-8 text-balance">
            Découvrez des hijabs pensés pour sublimer chaque look — des teintes
            douces aux tons profonds, choisis avec soin.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
            <Link
              to="/boutique"
              className="bg-plum text-cream text-sm font-medium px-7 py-3.5 rounded-full hover:bg-plum-soft transition-colors"
            >
              Découvrir la collection
            </Link>
            <Link
              to="/boutique?filter=nouveautes"
              className="border border-plum/30 text-plum text-sm font-medium px-7 py-3.5 rounded-full hover:bg-blush/50 transition-colors"
            >
              Voir les nouveautés
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="order-1 md:order-2 relative"
        >
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-xl">
            <img
              src={lifestyleImages.mauve}
              alt="Foulards Scarf Life dans les tons roses et mauves"
              className="w-full h-full object-cover transition-transform duration-[1.2s] hover:scale-105"
            />
          </div>
          <div className="hidden md:block absolute -bottom-8 -left-8 w-40 h-40 rounded-3xl overflow-hidden shadow-lg border-4 border-cream">
            <img src={lifestyleImages.plum} alt="Foulards Scarf Life tons profonds" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-8 mt-16 text-mauve/70">
        <RibbonDivider />
      </div>
    </section>
  )
}
