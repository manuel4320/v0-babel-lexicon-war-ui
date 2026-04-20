"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Home, Share2, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GameOverMenuProps {
  isOpen: boolean
  isVictory?: boolean
  finalWPM: number
  finalScore: number
  accuracy: number
  timeElapsed: number
  wordsTyped: number
  enemiesDefeated?: number
  personalBest?: number
  onRestart: () => void
  onMainMenu: () => void
  onShare?: () => void
}

export function GameOverMenu({
  isOpen,
  isVictory = false,
  finalWPM,
  finalScore,
  accuracy,
  timeElapsed,
  wordsTyped,
  enemiesDefeated,
  personalBest = 0,
  onRestart,
  onMainMenu,
  onShare,
}: GameOverMenuProps) {
  const [showStats, setShowStats] = useState(false)
  const isNewRecord = finalWPM > personalBest

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowStats(true), 800)
      return () => clearTimeout(timer)
    } else {
      setShowStats(false)
    }
  }, [isOpen])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const stats = [
    { label: "WPM FINAL", value: finalWPM, highlight: true },
    { label: "PRECISIÓN", value: `${accuracy}%`, highlight: accuracy >= 95 },
    { label: "PALABRAS", value: wordsTyped },
    { label: "TIEMPO", value: formatTime(timeElapsed) },
    ...(enemiesDefeated !== undefined
      ? [{ label: "ENEMIGOS", value: enemiesDefeated }]
      : []),
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          {/* Background effects */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Victory/Defeat glow */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0.3 }}
              transition={{ duration: 1 }}
              className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{
                backgroundColor: isVictory
                  ? "var(--babel-glow)"
                  : "var(--babel-enjambre)",
              }}
            />

            {/* Particles */}
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: "50%",
                  y: "50%",
                  scale: 0,
                }}
                animate={{
                  x: `${Math.random() * 100}%`,
                  y: `${Math.random() * 100}%`,
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  delay: Math.random() * 0.5,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 3,
                }}
                className="absolute h-1 w-1 rounded-full"
                style={{
                  backgroundColor: isVictory
                    ? "var(--babel-glow)"
                    : "var(--babel-enjambre)",
                }}
              />
            ))}

            {/* Grid */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 w-full max-w-md px-6">
            {/* Status header */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8 text-center"
            >
              {/* Status icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full border-2"
                style={{
                  borderColor: isVictory
                    ? "var(--babel-glow)"
                    : "var(--babel-enjambre)",
                  boxShadow: `0 0 40px ${
                    isVictory ? "var(--babel-glow)" : "var(--babel-enjambre)"
                  }40`,
                }}
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="font-mono text-3xl"
                  style={{
                    color: isVictory
                      ? "var(--babel-glow)"
                      : "var(--babel-enjambre)",
                  }}
                >
                  {isVictory ? "◆" : "✕"}
                </motion.span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-2 font-mono text-3xl font-bold tracking-[0.2em]"
                style={{
                  color: isVictory
                    ? "var(--babel-glow)"
                    : "var(--babel-enjambre)",
                }}
              >
                {isVictory ? "VICTORIA" : "GAME OVER"}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-mono text-sm text-muted-foreground"
              >
                {isVictory
                  ? "El Enjambre ha sido derrotado"
                  : "El Enjambre prevaleció"}
              </motion.p>

              {/* New record badge */}
              <AnimatePresence>
                {isNewRecord && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, type: "spring" }}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--babel-warning)] bg-[var(--babel-warning)]/10 px-4 py-1"
                  >
                    <Trophy className="h-4 w-4 text-[var(--babel-warning)]" />
                    <span className="font-mono text-xs font-medium tracking-wider text-[var(--babel-warning)]">
                      NUEVO RÉCORD PERSONAL
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Score display */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-8 rounded-lg border border-border/50 bg-card/80 p-6 text-center backdrop-blur-sm"
            >
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Puntuación Final
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="font-mono text-4xl font-bold text-foreground"
              >
                {finalScore.toLocaleString()}
              </motion.p>
            </motion.div>

            {/* Stats grid */}
            <AnimatePresence>
              {showStats && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mb-8 grid grid-cols-2 gap-3"
                >
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 * index }}
                      className={`rounded-lg border p-4 text-center ${
                        stat.highlight
                          ? "border-primary/50 bg-primary/5"
                          : "border-border/30 bg-card/50"
                      }`}
                    >
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {stat.label}
                      </p>
                      <p
                        className={`font-mono text-xl font-bold ${
                          stat.highlight ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {stat.value}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="space-y-3"
            >
              <Button
                onClick={onRestart}
                className="w-full gap-3 bg-primary py-6 font-mono text-sm tracking-wider text-primary-foreground hover:bg-primary/90"
              >
                <RotateCcw className="h-4 w-4" />
                JUGAR DE NUEVO
              </Button>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={onMainMenu}
                  className="flex-1 gap-2 border-border/50 bg-card/50 py-6 font-mono text-sm tracking-wider hover:border-primary/50 hover:bg-card"
                >
                  <Home className="h-4 w-4" />
                  MENÚ
                </Button>

                {onShare && (
                  <Button
                    variant="outline"
                    onClick={onShare}
                    className="flex-1 gap-2 border-border/50 bg-card/50 py-6 font-mono text-sm tracking-wider hover:border-primary/50 hover:bg-card"
                  >
                    <Share2 className="h-4 w-4" />
                    COMPARTIR
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-8 text-center font-mono text-xs italic text-muted-foreground/50"
            >
              &quot;Las palabras no se acaban. Solo cambian de mano.&quot;
              <br />
              <span className="text-[10px] not-italic">— Lyra Voss</span>
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
