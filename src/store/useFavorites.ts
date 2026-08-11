import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type FavoritesState = {
  ids: string[]
  toggle: (id: string) => boolean // returns true if now favorited
  remove: (id: string) => void
  isFavorite: (id: string) => boolean
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const has = get().ids.includes(id)
        set((state) => ({
          ids: has ? state.ids.filter((i) => i !== id) : [...state.ids, id],
        }))
        return !has
      },
      remove: (id) => set((state) => ({ ids: state.ids.filter((i) => i !== id) })),
      isFavorite: (id) => get().ids.includes(id),
    }),
    { name: 'scarf-life-favorites' }
  )
)
