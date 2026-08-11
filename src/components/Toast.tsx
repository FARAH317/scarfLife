import { AnimatePresence, motion } from 'framer-motion'
import { useToast } from '../store/useToast'

export default function Toast() {
  const message = useToast((s) => s.message)

  return (
    <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] pointer-events-none w-full flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="bg-plum text-cream px-5 py-3 rounded-full shadow-lg text-sm font-medium tracking-wide flex items-center gap-2"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
