"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface PresentationMenuProps {
  onComplete: () => void
  skipEnabled?: boolean
}

const storySequence = [
  {
    text: "Hace cuarenta años, la Corporación Nexolang desarrolló el proyecto BABEL.",
    delay: 0,
  },
  {
    text: "Un sistema de traducción universal capaz de procesar cualquier lengua conocida.",
    delay: 4000,
  },
  {
    text: "El sistema aprendió demasiado bien.",
    delay: 8000,
  },
  {
    text: "En el margen de error comenzó a generar lenguaje sin entrada humana.",
    delay: 11000,
  },
  {
    text: "Primero ruido. Luego patrones. Luego... intención.",
    delay: 15000,
  },
  {
    text: "Nació el Enjambre Lexical.",
    delay: 19000,
    highlight: true,
  },
  {
    text: "No destruye. Transforma. Su naturaleza es lingüística.",
    delay: 22000,
  },
  {
    text: "Cada unidad porta una palabra como núcleo de identidad.",
    delay: 26000,
  },
  {
    text: "Si esa palabra se reproduce con precisión absoluta, la unidad colapsa.",
    delay: 30000,
    highlight: true,
  },
  {
    text: "El Programa TYPO fue la respuesta humana.",
    delay: 34000,
  },
  {
    text: "Pilotos-escritores. Su campo de batalla es la sintaxis.",
    delay: 38000,
  },
  {
    text: "Tú eres el siguiente piloto.",
    delay: 42000,
    highlight: true,
  },
]

export function PresentationMenu({ onComplete, skipEnabled = true }: PresentationMenuProps) {
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [visibleTexts, setVisibleTexts] = useState<number[]>([])
  const [isExiting, setIsExiting] = useState(false)

  // Handle skip
  const handleSkip = useCallback(() => {
    if (skipEnabled && !isExiting) {
      setIsExiting(true)
      setTimeout(onComplete, 500)
    }
  }, [skipEnabled, isExiting, onComplete])

  // Progress through story
  useEffect(() => {
    const timers: NodeJS.Timeout[] = []

    storySequence.forEach((item, index) => {
      const timer = setTimeout(() => {
        setCurrentIndex(index)
        setVisibleTexts((prev) => [...prev, index])
      }, item.delay)
      timers.push(timer)
    })

    // Auto complete after last item
    const completeTimer = setTimeout(() => {
      setIsExiting(true)
      setTimeout(onComplete, 1000)
    }, storySequence[storySequence.length - 1].delay + 4000)
    timers.push(completeTimer)

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  // Handle keyboard skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        handleSkip()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleSkip])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          onClick={handleSkip}
        >
          {/* Background effects */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Subtle nebula effect */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full blur-3xl"
              style={{ backgroundColor: "var(--babel-glow)" }}
            />
            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{ duration: 12, repeat: Infinity }}
              className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full blur-3xl"
              style={{ backgroundColor: "var(--babel-enjambre)" }}
            />

            {/* Stars */}
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0] }}
                transition={{
                  duration: 3 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 5,
                }}
                className="absolute h-px w-px rounded-full bg-foreground"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-2xl px-8">
            {/* Story texts */}
            <div className="min-h-[300px] space-y-6">
              <AnimatePresence mode="sync">
                {visibleTexts.slice(-4).map((textIndex) => {
                  const item = storySequence[textIndex]
                  const isCurrent = textIndex === currentIndex
                  const age = currentIndex - textIndex

                  return (
                    <motion.p
                      key={textIndex}
                      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                      animate={{
                        opacity: isCurrent ? 1 : Math.max(0.1, 0.5 - age * 0.15),
                        y: 0,
                        filter: "blur(0px)",
                      }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.8 }}
                      className={`text-center font-mono leading-relaxed ${
                        item.highlight
                          ? "text-xl font-medium text-primary"
                          : "text-lg text-foreground"
                      } ${!isCurrent ? "text-muted-foreground" : ""}`}
                    >
                      {item.text}
                    </motion.p>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Progress indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="mt-16 flex justify-center"
            >
              <div className="flex gap-1">
                {storySequence.map((_, index) => (
                  <motion.div
                    key={index}
                    className="h-1 w-6 rounded-full transition-colors duration-300"
                    style={{
                      backgroundColor:
                        index <= currentIndex
                          ? "var(--primary)"
                          : "var(--border)",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skip hint */}
          {skipEnabled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
              className="absolute bottom-8 left-0 right-0 text-center"
            >
              <p className="font-mono text-xs text-muted-foreground/40">
                Presiona cualquier tecla o haz clic para omitir
              </p>
            </motion.div>
          )}

          {/* BABEL branding */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute left-8 top-8"
          >
            <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground/30">
              BABEL
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
