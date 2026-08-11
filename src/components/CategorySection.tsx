import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { collections } from '../lib/products'

export default function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 py-6 md:py-10">
      <div className="text-center mb-9">
        <h2 className="font-display text-3xl md:text-4xl">Trouvez votre style</h2>
      </div>

      <div className="flex gap-4 md:gap-5 overflow-x-auto no-scrollbar pb-2 md:grid md:grid-cols-5">
        {collections.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="shrink-0 w-36 md:w-auto"
          >
            <Link to={`/boutique?collection=${c.id}`} className="group block">
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4]">
                <img
                  src={c.image}
                  alt={c.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/60 via-transparent to-transparent" />
                <p className="absolute bottom-3.5 left-0 right-0 text-center text-cream font-display text-base md:text-lg px-2">
                  {c.label}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
