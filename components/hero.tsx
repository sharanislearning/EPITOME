'use client'

import { useEffect, useRef } from 'react'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return
      const scrollY = window.scrollY
      imageRef.current.style.transform = `translateY(${scrollY * 0.5}px)`
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Parallax Background */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(255,107,53,0.1) 0%, rgba(255,179,71,0.05) 100%)',
        }}
      />

      {/* Layered Content */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Geometric shapes */}
        <div className="absolute top-20 right-10 w-96 h-96 border-2 border-accent opacity-20 transform rotate-45" />
        <div className="absolute bottom-20 left-10 w-64 h-64 border-2 border-accent opacity-10 transform -rotate-45" />
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
        <div className="mb-8 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-card border border-border mb-6">
            <p className="text-sm font-semibold tracking-widest text-accent uppercase">
              New Collection 2026
            </p>
          </div>
        </div>

        <h1 className="mb-6 animate-slide-in-up text-foreground" style={{ animationDelay: '0.1s' }}>
          EPITOME
        </h1>

        <p className="text-xl md:text-2xl font-light mb-12 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Where urban culture meets premium craftsmanship. Redefine your style with pieces that challenge convention.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            suppressHydrationWarning
            className="px-8 py-4 bg-accent text-card font-bold text-sm tracking-wide hover:bg-accent-light transition-colors duration-300 transform hover:scale-105"
            style={{ animationDelay: '0.3s' }}
          >
            EXPLORE COLLECTION
          </button>
          <button
            suppressHydrationWarning
            className="px-8 py-4 border-2 border-foreground text-foreground font-bold text-sm tracking-wide hover:bg-foreground hover:text-card transition-colors duration-300"
            style={{ animationDelay: '0.4s' }}
          >
            WATCH VIDEO
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-pulse-glow">
          <p className="text-sm font-light tracking-widest uppercase text-muted-foreground">
            Scroll to explore
          </p>
          <div className="w-0.5 h-8 bg-accent" />
        </div>
      </div>
    </section>
  )
}
