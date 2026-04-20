"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Swords, Trophy, Settings, LogOut, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MainMenuProps {
  onStartRacing: () => void
  onStartCombat: () => void
  onSettings: () => void
  onLeaderboard: () => void
  onExit?: () => void
  playerName?: string
  bestWPM?: number
}

export function MainMenu({
  onStartRacing,
  onStartCombat,
  onSettings,
  onLeaderboard,
  onExit,
  playerName = "PILOTO",
  bestWPM = 0,
}: MainMenuProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null)
  const [isMuted, setIsMuted] = useState(false)

  const menuItems = [
    {
      id: "racing",
      label: "MODO CARRERA",
      description: "Velocidad pura. Tu WPM determina tu velocidad.",
      icon: Play,
      color: "var(--babel-glow)",
      onClick: onStartRacing,
    },
    {
      id: "combat",
      label: "MODO COMBATE",
      description: "Enfrenta al Enjambre. Escribe para destruir.",
      icon: Swords,
      color: "var(--babel-enjambre)",
      onClick: onStartCombat,
    },
    {
      id: "leaderboard",
      label: "CLASIFICACIÓN",
      description: "Los mejores pilotos del Programa TYPO.",
      icon: Trophy,
      color: "var(--babel-warning)",
      onClick: onLeaderboard,
    },
    {
      id: "settings",
      label: "CONFIGURACIÓN",
      description: "Ajusta controles, audio y visuales.",
      icon: Settings,
      color: "var(--muted-foreground)",
      onClick: onSettings,
    },
  ]

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: "var(--babel-glow)" }}
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: "var(--babel-enjambre)" }}
        />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Scan lines */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]" />
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex items-center justify-between p-6"
      >
        {/* Player info */}
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-sm text-primary">
            {playerName[0]}
          </div>
          <div>
            <p className="font-mono text-sm text-foreground">{playerName}</p>
            <p className="font-mono text-xs text-muted-foreground">
              Mejor WPM: <span className="text-primary">{bestWPM}</span>
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            className="text-muted-foreground hover:text-foreground"
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
          {onExit && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onExit}
              className="text-muted-foreground hover:text-destructive"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      </motion.header>

      {/* Main content */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          {/* Decorative element */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
          />

          {/* Title */}
          <h1 className="relative mb-2">
            <span
              className="glitch font-mono text-5xl font-bold tracking-[0.2em] text-foreground md:text-7xl"
              data-text="BABEL"
            >
              BABEL
            </span>
          </h1>
          <p className="font-mono text-lg tracking-[0.5em] text-primary md:text-xl">
            LEXICON WAR
          </p>

          {/* Decorative element */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 font-mono text-xs italic tracking-wider text-muted-foreground"
          >
            &quot;Las palabras no se acaban. Solo cambian de mano.&quot;
          </motion.p>
        </motion.div>

        {/* Menu buttons */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid w-full max-w-md gap-3"
        >
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <button
                onClick={item.onClick}
                onMouseEnter={() => setHoveredButton(item.id)}
                onMouseLeave={() => setHoveredButton(null)}
                className="group relative w-full overflow-hidden rounded-lg border border-border/50 bg-card/50 p-4 text-left transition-all duration-300 hover:border-primary/50 hover:bg-card"
              >
                {/* Hover glow effect */}
                <AnimatePresence>
                  {hoveredButton === item.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 -z-10"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${item.color}15 0%, transparent 70%)`,
                      }}
                    />
                  )}
                </AnimatePresence>

                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg border transition-all duration-300 group-hover:border-transparent"
                    style={{
                      borderColor: `${item.color}30`,
                      backgroundColor: hoveredButton === item.id ? `${item.color}20` : "transparent",
                    }}
                  >
                    <item.icon
                      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: item.color }}
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <p
                      className="font-mono text-sm font-medium tracking-wider transition-colors"
                      style={{ color: hoveredButton === item.id ? item.color : "inherit" }}
                    >
                      {item.label}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <motion.span
                    animate={{ x: hoveredButton === item.id ? 5 : 0 }}
                    className="font-mono text-muted-foreground transition-colors group-hover:text-foreground"
                  >
                    →
                  </motion.span>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.nav>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 p-6 text-center"
      >
        <p className="font-mono text-xs text-muted-foreground/40">
          PROGRAMA TYPO · BABEL: LEXICON WAR · v1.0.0
        </p>
      </motion.footer>
    </div>
  )
}
