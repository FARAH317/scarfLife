import type { Product } from '../lib/products'
import ProductCard from './ProductCard'

type Props = {
  products: Product[]
}

export default function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="sparkle text-2xl mb-2">✦</p>
        <p className="font-display text-xl text-plum mb-1">Nous n'avons rien trouvé pour cette recherche.</p>
        <p className="text-sm text-charcoal/60">Essayez une autre couleur ou un autre modèle.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}
