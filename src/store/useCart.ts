import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  productId: string
  colorName: string
  quantity: number
}

type CartState = {
  items: CartItem[]
  addItem: (productId: string, colorName: string, quantity: number) => void
  removeItem: (productId: string, colorName: string) => void
  updateQuantity: (productId: string, colorName: string, quantity: number) => void
  clearCart: () => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (productId, colorName, quantity) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === productId && i.colorName === colorName
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === productId && i.colorName === colorName
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            }
          }
          return { items: [...state.items, { productId, colorName, quantity }] }
        }),
      removeItem: (productId, colorName) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.colorName === colorName)
          ),
        })),
      updateQuantity: (productId, colorName, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.productId === productId && i.colorName === colorName
                ? { ...i, quantity: Math.max(1, quantity) }
                : i
            ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'scarf-life-cart' }
  )
)
