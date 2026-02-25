'use client'

import { useIntersection } from '@/hooks/use-intersection'

export function BrandStory() {
  const { ref, isVisible } = useIntersection({ threshold: 0.3 })

  return (
    <section ref={ref} className="w-full py-20 px-6 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
        >
          <div className="inline-block px-4 py-2 bg-background border border-border mb-6">
            <p className="text-sm font-semibold tracking-widest text-accent uppercase">
              About EPITOME
            </p>
          </div>

          <h2 className="text-foreground mb-6">
            Defining a Generation{'\''}s Style
          </h2>

          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Founded in 2020, EPITOME emerged from a single vision: to create streetwear that
              resonates with the generation that refuses to compromise on authenticity or quality.
            </p>
            <p>
              We believe that fashion is a form of self-expression. Every piece we create tells a
              story of rebellion, craftsmanship, and cultural heritage. Our collections are born from
              the streets and refined in the studio.
            </p>
            <p>
              From limited drops to collaborative capsules, EPITOME continues to push boundaries and
              challenge the conventions of modern fashion. We are not just creating clothes; we are
              building a community.
            </p>
          </div>

          <div className="mt-8">
            <button
              suppressHydrationWarning
              className="px-6 py-3 bg-foreground text-card font-bold text-sm tracking-wide hover:scale-105 transition-transform"
            >
              READ OUR STORY
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="relative">
            {/* Decorative frame */}
            <div className="absolute -inset-6 border-2 border-accent opacity-20" />

            {/* Image placeholder */}
            <div className="relative bg-background border-2 border-accent h-96 overflow-hidden">
              <img
                src="/ept.png"
                alt="Streetwear Revolution"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Stats boxes */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-background border border-border p-4">
                <p className="text-2xl font-black text-accent">50K+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  Community Members
                </p>
              </div>
              <div className="bg-background border border-border p-4">
                <p className="text-2xl font-black text-accent">180+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  Countries Shipped
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
