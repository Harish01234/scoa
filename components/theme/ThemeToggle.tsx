"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Sun, Moon, Monitor } from "lucide-react"
import { useTheme } from "@/lib/use-theme"

const CYCLE: Array<"light" | "dark" | "system"> = ["light", "dark", "system"]

const icons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const glows = {
  light: "shadow-[0_0_24px_rgba(251,191,36,0.5)]",
  dark: "shadow-[0_0_24px_rgba(99,102,241,0.5)]",
  system: "shadow-[0_0_20px_rgba(148,163,184,0.4)]",
}

export default function ThemeToggle() {
  const { theme, setMode } = useTheme()

  const handleCycle = () => {
    const idx = CYCLE.indexOf(theme)
    const next = CYCLE[(idx + 1) % CYCLE.length]
    setMode(next)
  }

  const Icon = icons[theme]

  return (
    <motion.button
      onClick={handleCycle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative flex items-center justify-center w-12 h-12 rounded-xl
        border border-white/20 dark:border-white/10
        bg-white/40 dark:bg-white/5 backdrop-blur-md
        text-neutral-700 dark:text-neutral-300
        hover:bg-white/60 dark:hover:bg-white/10
        ${glows[theme]}
      `}
      aria-label={`Theme: ${theme}. Click to cycle.`}
    >
      <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={theme}
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 90, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 25,
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Icon size={20} strokeWidth={1.75} />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.button>
  )
}
