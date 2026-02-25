'use client'

import { useState } from 'react'
import { useIntersection } from '@/hooks/use-intersection'

export function Lookbook() {
  const [expanded, setExpanded] = useState<number | null>(null)

  const lookbooks = [
    {
      id: 1,
      title: 'Urban Explorer',
      description: 'Mix functionality with style. Perfect for the city wanderer.',
      items: ['Oversized Hoodie', 'Cargo Pants', 'Crossbody Bag'],
    },
    {
      id: 2,
      title: 'Street Minimalist',
      description: 'Essential pieces that speak volumes through simplicity.',
      items: ['Essential Tee', 'Classic Denim', 'Street Cap'],
    },
    {
      id: 3,
      title: 'Culture Clash',
      description: 'Bold statements. Confident expression. Limitless possibilities.',
      items: ['Utility Jacket', 'Cargo Shorts', 'Statement Kicks'],
    },
  ]

  const { ref, isVisible } = useIntersection({ threshold: 0.2 })

  return (
    <section ref={ref} className="w-full py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-foreground mb-4">EPITOME Lookbooks</h2>
          <p className="text-muted-foreground max-w-2xl">
            Discover how to style each collection. Get inspired by our creative director{'\''}s curated looks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {lookbooks.map((lookbook, idx) => (
            <LookbookCard
              key={lookbook.id}
              lookbook={lookbook}
              isExpanded={expanded === lookbook.id}
              onToggle={() => setExpanded(expanded === lookbook.id ? null : lookbook.id)}
              isVisible={isVisible}
              delay={idx}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function LookbookCard({
  lookbook,
  isExpanded,
  onToggle,
  isVisible,
  delay,
}: {
  lookbook: any
  isExpanded: boolean
  onToggle: () => void
  isVisible: boolean
  delay: number
}) {
  return (
    <div
      className={`transition-all duration-500 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: isVisible ? `${delay * 100}ms` : '0ms' }}
    >
      <button
        suppressHydrationWarning
        onClick={onToggle}
        className="w-full bg-card border-2 border-foreground hover:border-accent transition-colors overflow-hidden text-left"
      >
        {/* Expandable Header */}
        <div className="p-6 flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-2">{lookbook.title}</h3>
            <p className="text-sm text-muted-foreground">{lookbook.description}</p>
          </div>
          <div
            className={`flex-shrink-0 w-6 h-6 border-2 border-foreground flex items-center justify-center transition-transform ${
              isExpanded ? 'rotate-45' : ''
            }`}
          >
            <span className="text-lg">+</span>
          </div>
        </div>

        {/* Expandable Content */}
        <div
          className={`overflow-hidden transition-all duration-300 border-t border-border ${
            isExpanded ? 'max-h-64' : 'max-h-0'
          }`}
        >
          <div className="p-6 bg-background space-y-3">
            {lookbook.items.map((item: string, idx: number) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
            <div className="mt-4 text-sm font-bold text-accent hover:text-accent-light transition-colors uppercase tracking-wider cursor-pointer">
              Shop This Look →
            </div>
          </div>
        </div>
      </button>
    </div>
  )
}
