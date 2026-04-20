"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, RotateCcw, Home, Settings, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PauseMenuProps {
  isOpen: boolean
  onResume: () => void
  onRestart: () => void
  onMainMenu: () => void
  onSettings?: () => void
  currentWPM?: number
  currentScore?: number
  timeElapsed?: number
  isMuted?: boolean
  onToggleMute?: () => void
}

export function PauseMenu({
  isOpen,
  onResume,
  onRestart,
  onMainMenu,
  onSettings,
  currentWPM = 0,
  currentScore = 0,
  timeElapsed = 0,
  isMuted = false,
  onToggleMute,
}: PauseMenuProps) {
  // Handle ESC key to resume
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onResume()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onResume])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const menuItems = [
    {
      id: "resume",
      label: "CONTINUAR",
      icon: Play,
      onClick: onResume,
      primary: true,
    },
    {
      id: "restart",
      label: "REINICIAR",
      icon: RotateCcw,
      onClick: onRestart,
    },
    ...(onSettings
      ? [
          {
            id: "settings",
            label: "CONFIGURACIÓN",
            icon: Settings,
            onClick: onSettings,
          },
        ]
      : []),
    {
      id: "mainmenu",
      label: "MENÚ PRINCIPAL",
      icon: Home,
      onClick: onMainMenu,
    },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/90 backdrop-blur-sm"
            onClick={onResume}
          />

          {/* Scan line effect */}
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-primary/5 to-transparent"
          />

          {/* Menu container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative z-10 w-full max-w-sm px-6"
          >
            {/* Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mb-8 text-center"
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                <div className="h-3 w-3 rounded-sm bg-primary" />
                <div className="ml-1 h-3 w-3 rounded-sm bg-primary" />
              </div>
              <h2 className="font-mono text-2xl font-bold tracking-[0.3em] text-foreground">
                PAUSA
              </h2>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              />
            </motion.div>

            {/* Current stats */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8 grid grid-cols-3 gap-4 rounded-lg border border-border/50 bg-card/50 p-4"
            >
              <div className="text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  WPM
                </p>
                <p className="font-mono text-xl font-bold text-primary">
                  {currentWPM}
                </p>
              </div>
              <div className="border-x border-border/30 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Puntos
                </p>
                <p className="font-mono text-xl font-bold text-foreground">
                  {currentScore.toLocaleString()}
                </p>
              </div>
              <div className="text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Tiempo
                </p>
                <p className="font-mono text-xl font-bold text-foreground">
                  {formatTime(timeElapsed)}
                </p>
              </div>
            </motion.div>

            {/* Menu items */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Button
                    variant={item.primary ? "default" : "outline"}
                    onClick={item.onClick}
                    className={`group w-full justify-start gap-4 py-6 font-mono text-sm tracking-wider ${
                      item.primary
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "border-border/50 bg-card/50 hover:border-primary/50 hover:bg-card"
                    }`}
                  >
                    <item.icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                    {item.label}
                  </Button>
                </motion.div>
              ))}
            </motion.div>

            {/* Audio toggle */}
            {onToggleMute && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex justify-center"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onToggleMute}
                  className="gap-2 font-mono text-xs text-muted-foreground hover:text-foreground"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-4 w-4" />
                      SILENCIADO
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      AUDIO ACTIVO
                    </>
                  )}
                </Button>
              </motion.div>
            )}

            {/* ESC hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 text-center font-mono text-xs text-muted-foreground/50"
            >
              Presiona <span className="text-primary">ESC</span> para continuar
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
