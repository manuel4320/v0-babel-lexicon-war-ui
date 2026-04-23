"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface TitleAnimationProps {
  onAnimationComplete?: () => void
  autoPlay?: boolean
}

interface Spark {
  id: number
  x: number
  y: number
  angle: number
  speed: number
  size: number
  color: string
}

export function TitleAnimation({ onAnimationComplete, autoPlay = true }: TitleAnimationProps) {
  const [phase, setPhase] = useState<"collision" | "sparks" | "final">(autoPlay ? "collision" : "final")
  const [sparks, setSparks] = useState<Spark[]>([])
  const [showSparks, setShowSparks] = useState(false)

  // Generate sparks on collision
  const generateSparks = useCallback(() => {
    const newSparks: Spark[] = []
    const sparkColors = [
      "var(--babel-glow)",
      "var(--babel-enjambre)", 
      "var(--primary)",
      "#ffffff",
      "#ffcc00",
    ]
    
    for (let i = 0; i < 40; i++) {
      newSparks.push({
        id: i,
        x: 0,
        y: 0,
        angle: Math.random() * 360,
        speed: 2 + Math.random() * 8,
        size: 2 + Math.random() * 6,
        color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
      })
    }
    setSparks(newSparks)
    setShowSparks(true)
  }, [])

  // Animation sequence
  useEffect(() => {
    if (!autoPlay) return

    const timers: NodeJS.Timeout[] = []

    // Phase 1: Collision happens at 1s, generate sparks
    timers.push(setTimeout(() => {
      generateSparks()
    }, 1000))

    // Phase 2: Transition to sparks phase
    timers.push(setTimeout(() => {
      setPhase("sparks")
    }, 1200))

    // Phase 3: Hide sparks and transition to final layout
    timers.push(setTimeout(() => {
      setShowSparks(false)
    }, 1800))

    // Phase 4: Final layout
    timers.push(setTimeout(() => {
      setPhase("final")
      onAnimationComplete?.()
    }, 2200))

    return () => timers.forEach(clearTimeout)
  }, [autoPlay, generateSparks, onAnimationComplete])

  if (phase === "final" || !autoPlay) {
    // Final static layout - BABEL on top, The Lexicon War below
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        {/* BABEL Title */}
        <motion.div
          initial={autoPlay ? { y: -20, opacity: 0 } : { y: 0, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src="/images/babel-title.png"
            alt="BABEL"
            width={400}
            height={150}
            className="h-auto w-[280px] md:w-[400px]"
            priority
          />
        </motion.div>
      </motion.div>
    )
  }

  // Collision animation phase
  return (
    <div className="relative flex h-[200px] items-center justify-center overflow-hidden md:h-[300px]">
      {/* BABEL coming from right */}
      <motion.div
        initial={{ x: "100vw", opacity: 1 }}
        animate={
          phase === "collision" 
            ? { x: 60, opacity: 1 }
            : { x: 0, y: -60, opacity: 0, scale: 0.5 }
        }
        transition={{ 
          duration: phase === "collision" ? 1 : 0.5,
          ease: phase === "collision" ? [0.25, 0.46, 0.45, 0.94] : "easeOut"
        }}
        className="absolute z-10"
      >
        <div 
          className="font-mono text-5xl font-bold tracking-[0.2em] md:text-7xl"
          style={{
            background: "linear-gradient(180deg, #6bb8d4 0%, #3a6d8c 50%, #2d4a5e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 30px rgba(107, 184, 212, 0.5)",
            filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5))",
          }}
        >
          BABEL
        </div>
      </motion.div>

      {/* The Lexicon War coming from left */}
      <motion.div
        initial={{ x: "-100vw", opacity: 1 }}
        animate={
          phase === "collision"
            ? { x: -80, opacity: 1 }
            : { x: 0, y: 60, opacity: 0, scale: 0.5 }
        }
        transition={{ 
          duration: phase === "collision" ? 1 : 0.5,
          ease: phase === "collision" ? [0.25, 0.46, 0.45, 0.94] : "easeOut"
        }}
        className="absolute z-10"
      >
        <div 
          className="font-mono text-2xl font-bold tracking-[0.3em] md:text-4xl"
          style={{
            background: "linear-gradient(180deg, #8b3a3a 0%, #5c2828 50%, #3d1a1a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 20px rgba(139, 58, 58, 0.5)",
            filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5))",
          }}
        >
          The Lexicon War
        </div>
      </motion.div>

      {/* Spark explosion effect */}
      <AnimatePresence>
        {showSparks && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {/* Central flash */}
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute h-20 w-20 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(107,184,212,0.5) 50%, transparent 70%)",
              }}
            />

            {/* Sparks */}
            {sparks.map((spark) => (
              <motion.div
                key={spark.id}
                initial={{ 
                  x: 0, 
                  y: 0, 
                  opacity: 1,
                  scale: 1,
                }}
                animate={{ 
                  x: Math.cos(spark.angle * Math.PI / 180) * spark.speed * 30,
                  y: Math.sin(spark.angle * Math.PI / 180) * spark.speed * 30,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{ 
                  duration: 0.6 + Math.random() * 0.4,
                  ease: "easeOut",
                }}
                className="absolute rounded-full"
                style={{
                  width: spark.size,
                  height: spark.size,
                  backgroundColor: spark.color,
                  boxShadow: `0 0 ${spark.size * 2}px ${spark.color}`,
                }}
              />
            ))}

            {/* Electric arcs */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`arc-${i}`}
                initial={{ 
                  opacity: 1, 
                  scale: 0,
                  rotate: i * 45,
                }}
                animate={{ 
                  opacity: 0, 
                  scale: 2,
                  rotate: i * 45 + 20,
                }}
                transition={{ 
                  duration: 0.4,
                  delay: Math.random() * 0.1,
                }}
                className="absolute h-1 w-16 origin-left"
                style={{
                  background: `linear-gradient(90deg, var(--primary) 0%, transparent 100%)`,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
