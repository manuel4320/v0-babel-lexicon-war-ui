"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EpilepsyWarningProps {
  onAccept: () => void
  autoSkipAfter?: number // seconds
}

export function EpilepsyWarning({ onAccept, autoSkipAfter = 10 }: EpilepsyWarningProps) {
  const [countdown, setCountdown] = useState(autoSkipAfter)
  const [canSkip, setCanSkip] = useState(false)

  useEffect(() => {
    // Enable skip after 2 seconds
    const skipTimer = setTimeout(() => setCanSkip(true), 2000)

    // Countdown timer
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      clearTimeout(skipTimer)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    if (countdown === 0) {
      onAccept()
    }
  }, [countdown, onAccept])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      >
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, var(--babel-warning) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Warning content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative z-10 mx-4 max-w-lg text-center"
        >
          {/* Warning icon */}
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full blur-xl"
                style={{ backgroundColor: "var(--babel-warning)" }}
              />
              <div className="relative rounded-full border-2 border-[var(--babel-warning)] bg-background p-6">
                <AlertTriangle className="h-12 w-12 text-[var(--babel-warning)]" />
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-4 font-mono text-2xl font-bold uppercase tracking-wider text-[var(--babel-warning)]"
          >
            Advertencia de Epilepsia
          </motion.h1>

          {/* Warning text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8 space-y-4"
          >
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Este juego contiene efectos visuales que pueden incluir patrones
              de luz intermitente y destellos que podrían provocar convulsiones
              en personas con epilepsia fotosensible.
            </p>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Si usted o alguien de su familia tiene antecedentes de epilepsia,
              consulte a un médico antes de jugar.
            </p>
            <p className="font-mono text-xs text-muted-foreground/60">
              Si experimenta mareos, alteración de la visión, contracciones
              musculares, desorientación o cualquier tipo de movimiento
              involuntario, deje de jugar inmediatamente.
            </p>
          </motion.div>

          {/* Accept button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: canSkip ? 1 : 0.5 }}
            transition={{ delay: 0.8 }}
            className="space-y-4"
          >
            <Button
              onClick={onAccept}
              disabled={!canSkip}
              className="relative overflow-hidden border-[var(--babel-warning)] bg-transparent px-8 py-6 font-mono text-sm uppercase tracking-wider text-[var(--babel-warning)] transition-all hover:bg-[var(--babel-warning)]/10 disabled:opacity-30"
              variant="outline"
            >
              {canSkip ? (
                "Entiendo y acepto continuar"
              ) : (
                <span className="flex items-center gap-2">
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--babel-warning)] border-t-transparent" />
                  Leyendo...
                </span>
              )}
            </Button>

            {/* Auto-continue countdown */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-mono text-xs text-muted-foreground/40"
            >
              Continúa automáticamente en {countdown}s
            </motion.p>
          </motion.div>

          {/* Bottom decoration */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mx-auto mt-8 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[var(--babel-warning)]/30 to-transparent"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
