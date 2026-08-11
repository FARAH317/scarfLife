import { Check } from 'lucide-react'
import type { ProductColor } from '../lib/products'

type Props = {
  colors: ProductColor[]
  selected: string
  onSelect: (name: string) => void
  size?: 'sm' | 'md'
}

export default function ColorSwatches({ colors, selected, onSelect, size = 'md' }: Props) {
  const dim = size === 'sm' ? 'w-6 h-6' : 'w-8 h-8'

  return (
    <div className="flex flex-wrap gap-2.5">
      {colors.map((c) => {
        const isSelected = c.name === selected
        const isLight = ['Blanc', 'Beige', 'Rose clair'].includes(c.name)
        return (
          <button
            key={c.name}
            type="button"
            aria-label={c.name}
            aria-pressed={isSelected}
            title={c.name}
            onClick={() => onSelect(c.name)}
            className={`relative ${dim} rounded-full transition-all duration-200 ${
              isSelected ? 'ring-2 ring-offset-2 ring-mauve ring-offset-cream scale-110' : 'hover:scale-105'
            }`}
            style={{ backgroundColor: c.hex, boxShadow: isSelected ? '0 0 8px rgba(156,124,140,0.5)' : undefined }}
          >
            {isSelected && (
              <Check
                size={size === 'sm' ? 11 : 13}
                strokeWidth={3}
                className={`absolute inset-0 m-auto ${isLight ? 'text-plum' : 'text-white'}`}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
