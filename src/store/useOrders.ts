import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from './useCart'

export type Order = {
  id: string
  date: string
  items: CartItem[]
  total: number
  status: 'Confirmée' | 'En préparation' | 'Expédiée' | 'Livrée'
  customer: {
    nom: string
    prenom: string
    telephone: string
    wilaya: string
    commune: string
    adresse: string
  }
  paymentMethod: string
}

type OrdersState = {
  orders: Order[]
  addOrder: (order: Order) => void
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
    }),
    { name: 'scarf-life-orders' }
  )
)
