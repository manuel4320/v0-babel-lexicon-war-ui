"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface LoadingScreenProps {
  mode: "racing" | "combat"
  progress?: number // 0-100
  onComplete?: () => void
  tips?: string[]
}

const racingTips = [
  "Mantén un ritmo constante para maximizar tu velocidad",
  "Los errores reducen tu velocidad — la precisión es clave",
  "El flujo continuo construye tu multiplicador de velocidad",
  "Tu WPM determina directamente qué tan rápido te mueves",
  "Usa Backspace para corregir errores rápidamente",
]

const combatTips = [
  "Cada unidad del Enjambre porta una palabra como núcleo",
  "Escribe la palabra exacta para colapsar al enemigo",
  "Los enemigos más rápidos requieren mayor velocidad de escritura",
  "Palabras más largas significan enemigos más resistentes",
  "Tab cambia entre objetivos — elige sabiamente",
]

export function LoadingScreen({ 
  mode, 
  progress = 0, 
  onComplete,
  tips: customTips 
}: LoadingScreenProps) {
  const [currentTip, setCurrentTip] = useState(0)
  const [displayProgress, setDisplayProgress] = useState(0)
  const tips = customTips || (mode === "racing" ? racingTips : combatTips)

  // Smooth progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev < progress) {
          return Math.min(prev + 1, progress)
        }
        return prev
      })
    }, 20)
    return () => clearInterval(interval)
  }, [progress])

  // Rotate tips
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [tips.length])

  // Auto complete
  useEffect(() => {
    if (displayProgress >= 100 && onComplete) {
      const timer = setTimeout(onComplete, 500)
      return () => clearTimeout(timer)
    }
  }, [displayProgress, onComplete])

  const modeConfig = {
    racing: {
      title: "MODO CARRERA",
      subtitle: "Velocidad es supervivencia",
      icon: "▶▶",
      color: "var(--babel-glow)",
    },
    combat: {
      title: "MODO COMBATE",
      subtitle: "Las palabras son tu arma",
      icon: "◆◆",
      color: "var(--babel-enjambre)",
    },
  }

  const config = modeConfig[mode]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
      >
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Scan line effect */}
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-primary/5 to-transparent"
          />
          
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />

          {/* Floating particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                opacity: 0
              }}
              animate={{ 
                y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                opacity: [0, 0.5, 0]
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              className="absolute h-1 w-1 rounded-full"
              style={{ backgroundColor: config.color }}
            />
          ))}
        </div>

        {/* Main content */}
        <div className="relative z-10 w-full max-w-xl px-8">
          {/* Mode icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <div
              className="flex h-24 w-24 items-center justify-center rounded-lg border font-mono text-2xl"
              style={{ 
                borderColor: config.color,
                color: config.color,
                boxShadow: `0 0 30px ${config.color}30`
              }}
            >
              {config.icon}
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-2 text-center"
          >
            <h1 
              className="font-mono text-3xl font-bold tracking-[0.3em]"
              style={{ color: config.color }}
            >
              {config.title}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-12 text-center font-mono text-sm tracking-wider text-muted-foreground"
          >
            {config.subtitle}
          </motion.p>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-4"
          >
            <div className="relative h-1 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ 
                  width: `${displayProgress}%`,
                  backgroundColor: config.color,
                  boxShadow: `0 0 20px ${config.color}`
                }}
              />
              {/* Shimmer effect */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </div>
          </motion.div>

          {/* Progress text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-12 flex items-center justify-between font-mono text-xs text-muted-foreground"
          >
            <span>CARGANDO SISTEMAS</span>
            <span style={{ color: config.color }}>{displayProgress}%</span>
          </motion.div>

          {/* Loading status items */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mb-12 space-y-2"
          >
            {["Motor léxico", "Sistema de input", "Renderizado 3D", "Audio espacial"].map((item, i) => {
              const itemProgress = Math.min(100, Math.max(0, (displayProgress - i * 20) * 2))
              const isComplete = itemProgress >= 100
              return (
                <div key={item} className="flex items-center gap-3 font-mono text-xs">
                  <span 
                    className="flex h-4 w-4 items-center justify-center rounded-sm border text-[8px]"
                    style={{ 
                      borderColor: isComplete ? config.color : "var(--border)",
                      color: isComplete ? config.color : "var(--muted-foreground)"
                    }}
                  >
                    {isComplete ? "✓" : "○"}
                  </span>
                  <span className={isComplete ? "text-foreground" : "text-muted-foreground"}>
                    {item}
                  </span>
                  {!isComplete && itemProgress > 0 && (
                    <span className="text-muted-foreground/50">
                      {Math.round(itemProgress)}%
                    </span>
                  )}
                </div>
              )
            })}
          </motion.div>

          {/* Tip section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="rounded-lg border border-border/50 bg-card/50 p-4"
          >
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
              Consejo del piloto
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={currentTip}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-mono text-sm leading-relaxed text-foreground/80"
              >
                {tips[currentTip]}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 flex items-center gap-2 font-mono text-xs text-muted-foreground/40"
        >
          <span className="h-1 w-1 animate-pulse rounded-full bg-primary" />
          <span>BABEL: LEXICON WAR</span>
          <span className="h-1 w-1 animate-pulse rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
