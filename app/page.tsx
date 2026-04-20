"use client"

import { useState, useEffect } from "react"
import {
  EpilepsyWarning,
  LoadingScreen,
  MainMenu,
  PauseMenu,
  GameOverMenu,
  PresentationMenu,
} from "@/components/game"

type GameScreen =
  | "epilepsy"
  | "presentation"
  | "menu"
  | "loading-racing"
  | "loading-combat"
  | "playing"
  | "paused"
  | "gameover-win"
  | "gameover-lose"

export default function BabelDemo() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>("epilepsy")
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [gameMode, setGameMode] = useState<"racing" | "combat">("racing")

  // Simulate loading progress
  useEffect(() => {
    if (currentScreen === "loading-racing" || currentScreen === "loading-combat") {
      setLoadingProgress(0)
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + Math.random() * 3 + 1
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [currentScreen])

  // Demo navigation
  const handleStartRacing = () => {
    setGameMode("racing")
    setCurrentScreen("loading-racing")
  }

  const handleStartCombat = () => {
    setGameMode("combat")
    setCurrentScreen("loading-combat")
  }

  const handleLoadingComplete = () => {
    setCurrentScreen("playing")
  }

  const handlePause = () => {
    setCurrentScreen("paused")
  }

  const handleResume = () => {
    setCurrentScreen("playing")
  }

  const handleRestart = () => {
    setCurrentScreen(gameMode === "racing" ? "loading-racing" : "loading-combat")
  }

  const handleMainMenu = () => {
    setCurrentScreen("menu")
  }

  const handleGameOver = (win: boolean) => {
    setCurrentScreen(win ? "gameover-win" : "gameover-lose")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Epilepsy Warning */}
      {currentScreen === "epilepsy" && (
        <EpilepsyWarning onAccept={() => setCurrentScreen("presentation")} />
      )}

      {/* Presentation / Intro */}
      {currentScreen === "presentation" && (
        <PresentationMenu onComplete={() => setCurrentScreen("menu")} />
      )}

      {/* Main Menu */}
      {currentScreen === "menu" && (
        <MainMenu
          onStartRacing={handleStartRacing}
          onStartCombat={handleStartCombat}
          onSettings={() => {}}
          onLeaderboard={() => {}}
          playerName="KAEL_VOSS"
          bestWPM={87}
        />
      )}

      {/* Loading Screens */}
      {currentScreen === "loading-racing" && (
        <LoadingScreen
          mode="racing"
          progress={Math.min(100, Math.round(loadingProgress))}
          onComplete={handleLoadingComplete}
        />
      )}

      {currentScreen === "loading-combat" && (
        <LoadingScreen
          mode="combat"
          progress={Math.min(100, Math.round(loadingProgress))}
          onComplete={handleLoadingComplete}
        />
      )}

      {/* Game Playing State (Demo placeholder) */}
      {currentScreen === "playing" && (
        <div className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
          <div className="text-center">
            <h2 className="mb-2 font-mono text-2xl font-bold tracking-wider text-foreground">
              JUGANDO: {gameMode === "racing" ? "MODO CARRERA" : "MODO COMBATE"}
            </h2>
            <p className="font-mono text-sm text-muted-foreground">
              Esta es una demostración de las interfaces de usuario
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handlePause}
              className="rounded-lg border border-primary/30 bg-primary/10 px-6 py-3 font-mono text-sm text-primary transition-colors hover:bg-primary/20"
            >
              PAUSAR (ESC)
            </button>
            <button
              onClick={() => handleGameOver(true)}
              className="rounded-lg border border-[var(--babel-success)]/30 bg-[var(--babel-success)]/10 px-6 py-3 font-mono text-sm text-[var(--babel-success)] transition-colors hover:bg-[var(--babel-success)]/20"
            >
              SIMULAR VICTORIA
            </button>
            <button
              onClick={() => handleGameOver(false)}
              className="rounded-lg border border-[var(--babel-enjambre)]/30 bg-[var(--babel-enjambre)]/10 px-6 py-3 font-mono text-sm text-[var(--babel-enjambre)] transition-colors hover:bg-[var(--babel-enjambre)]/20"
            >
              SIMULAR DERROTA
            </button>
          </div>

          {/* HUD Preview */}
          <div className="mt-8 w-full max-w-2xl rounded-lg border border-border/50 bg-card/30 p-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Vista previa del HUD
            </p>
            <div className="grid grid-cols-4 gap-4">
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">WPM</p>
                <p className="font-mono text-2xl font-bold text-primary">75</p>
              </div>
              <div className="rounded-lg border border-border/30 bg-card/50 p-4 text-center">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">Precisión</p>
                <p className="font-mono text-2xl font-bold text-foreground">96%</p>
              </div>
              <div className="rounded-lg border border-border/30 bg-card/50 p-4 text-center">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">Puntos</p>
                <p className="font-mono text-2xl font-bold text-foreground">12,450</p>
              </div>
              <div className="rounded-lg border border-border/30 bg-card/50 p-4 text-center">
                <p className="font-mono text-[10px] uppercase text-muted-foreground">Tiempo</p>
                <p className="font-mono text-2xl font-bold text-foreground">02:34</p>
              </div>
            </div>

            {/* Active word display */}
            <div className="mt-6 rounded-lg border border-primary/20 bg-background p-4 text-center">
              <p className="mb-2 font-mono text-xs uppercase text-muted-foreground">Palabra Activa</p>
              <p className="font-mono text-3xl tracking-widest">
                <span className="text-primary">SINC</span>
                <span className="text-muted-foreground/30">RONIZAR</span>
                <span className="ml-2 inline-block h-6 w-0.5 animate-typing-cursor bg-primary" />
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Pause Menu */}
      <PauseMenu
        isOpen={currentScreen === "paused"}
        onResume={handleResume}
        onRestart={handleRestart}
        onMainMenu={handleMainMenu}
        onSettings={() => {}}
        currentWPM={75}
        currentScore={12450}
        timeElapsed={154}
        isMuted={false}
        onToggleMute={() => {}}
      />

      {/* Game Over - Victory */}
      {currentScreen === "gameover-win" && (
        <GameOverMenu
          isOpen={true}
          isVictory={true}
          finalWPM={82}
          finalScore={28750}
          accuracy={94}
          timeElapsed={245}
          wordsTyped={312}
          enemiesDefeated={gameMode === "combat" ? 47 : undefined}
          personalBest={75}
          onRestart={handleRestart}
          onMainMenu={handleMainMenu}
        />
      )}

      {/* Game Over - Defeat */}
      {currentScreen === "gameover-lose" && (
        <GameOverMenu
          isOpen={true}
          isVictory={false}
          finalWPM={58}
          finalScore={8420}
          accuracy={78}
          timeElapsed={98}
          wordsTyped={89}
          enemiesDefeated={gameMode === "combat" ? 12 : undefined}
          personalBest={75}
          onRestart={handleRestart}
          onMainMenu={handleMainMenu}
        />
      )}
    </div>
  )
}
