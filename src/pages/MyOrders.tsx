import { Link } from 'react-router-dom'
import { useOrders } from '../store/useOrders'
import { getProduct, formatPrice } from '../lib/products'

const statuses = ['Confirmée', 'En préparation', 'Expédiée', 'Livrée'] as const

export default function MyOrders() {
  const orders = useOrders((s) => s.orders)

  return (
    <div className="max-w-3xl mx-auto px-6 md:px-8 py-10 md:py-14 pb-28 md:pb-14">
      <h1 className="font-display text-3xl md:text-4xl text-center mb-9">Mes commandes</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <p className="sparkle text-2xl mb-3">✦</p>
          <p className="font-display text-xl text-plum mb-1.5">Vous n'avez encore aucune commande.</p>
          <p className="text-sm text-charcoal/60 mb-6">Vos futures commandes apparaîtront ici.</p>
          <Link
            to="/boutique"
            className="inline-block bg-plum text-cream text-sm font-medium px-7 py-3 rounded-full hover:bg-plum-soft transition-colors"
          >
            Découvrir la boutique
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => {
            const stepIndex = statuses.indexOf(order.status)
            return (
              <div key={order.id} className="bg-ivory rounded-3xl p-6">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-display text-lg text-plum">Commande #{order.id}</h3>
                  <span className="text-xs text-charcoal/50">{order.date}</span>
                </div>

                {/* progress */}
                <div className="flex items-center gap-1.5 my-5">
                  {statuses.map((s, i) => (
                    <div key={s} className="flex-1 flex items-center gap-1.5">
                      <div className="flex flex-col items-center gap-1.5 flex-1">
                        <div
                          className={`w-full h-1.5 rounded-full ${i <= stepIndex ? 'bg-champagne' : 'bg-blush'}`}
                        />
                        <span
                          className={`text-[10px] text-center leading-tight ${
                            i <= stepIndex ? 'text-plum font-medium' : 'text-charcoal/40'
                          }`}
                        >
                          {s}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2.5 mb-4">
                  {order.items.map((item) => {
                    const product = getProduct(item.productId)
                    if (!product) return null
                    const color = product.colors.find((c) => c.name === item.colorName) ?? product.colors[0]
                    return (
                      <div key={item.productId + item.colorName} className="flex items-center gap-3">
                        <img src={color.image} alt={product.name} className="w-11 h-13 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-plum truncate">{product.name}</p>
                          <p className="text-xs text-charcoal/50">
                            {item.colorName} × {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm text-charcoal/70 shrink-0">
                          {formatPrice(product.price * item.quantity)}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-blush/60 pt-4">
                  <span className="text-sm text-charcoal/60">Total</span>
                  <span className="font-display text-plum">{formatPrice(order.total)}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
