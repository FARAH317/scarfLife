import { motion } from 'framer-motion'

type Sparkle = { top: string; left: string; size: number; delay: number }

const sparkles: Sparkle[] = [
  { top: '12%', left: '8%', size: 14, delay: 0 },
  { top: '22%', left: '88%', size: 10, delay: 0.6 },
  { top: '68%', left: '4%', size: 12, delay: 1.1 },
  { top: '78%', left: '92%', size: 16, delay: 0.3 },
  { top: '45%', left: '95%', size: 9, delay: 1.6 },
]

export default function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {sparkles.map((s, i) => (
        <motion.span
          key={i}
          className="sparkle absolute select-none"
          style={{ top: s.top, left: s.left, fontSize: s.size }}
          initial={{ opacity: 0.2, y: 0 }}
          animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  )
}
