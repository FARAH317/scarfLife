import { create } from 'zustand'

type ToastState = {
  message: string | null
  show: (message: string) => void
  clear: () => void
}

let timeoutId: ReturnType<typeof setTimeout> | null = null

export const useToast = create<ToastState>((set) => ({
  message: null,
  show: (message) => {
    if (timeoutId) clearTimeout(timeoutId)
    set({ message })
    timeoutId = setTimeout(() => set({ message: null }), 2600)
  },
  clear: () => set({ message: null }),
}))
