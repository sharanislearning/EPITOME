'use client'

import { useIntersection } from '@/hooks/use-intersection'

export function CategoryShowcase() {
  const categories = [
    { name: 'Apparel', count: '24 items', color: 'bg-accent' },
    { name: 'Accessories', count: '18 items', color: 'bg-accent-light' },
    { name: 'Footwear', count: '12 items', color: 'bg-accent' },
    { name: 'Collaboration', count: '8 items', color: 'bg-accent-light' },
  ]

  const { ref, isVisible } = useIntersection({ threshold: 0.2 })

  return (
    <section ref={ref} className="w-full py-20 px-6 bg-foreground text-card">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-card mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl">
            Explore our complete range organized by category. Find exactly what you{'\''}re looking for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => (
            <CategoryCard key={category.name} category={category} idx={idx} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ category, idx, isVisible }: { category: any; idx: number; isVisible: boolean }) {
  return (
    <button
      suppressHydrationWarning
      className={`group relative h-64 overflow-hidden border-2 border-card hover:border-accent transition-all duration-300 transform hover:-translate-y-2 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        transitionDelay: isVisible ? `${idx * 75}ms` : '0ms',
      }}
    >
      {/* Background */}
      <div className={`absolute inset-0 ${category.color} opacity-20 group-hover:opacity-40 transition-opacity`} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6">
        <div className="text-left">
          <h3 className="text-2xl font-black text-card mb-2">{category.name}</h3>
          <p className="text-sm font-light text-card opacity-70">{category.count}</p>
        </div>

        {/* Hover Arrow */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-sm font-bold uppercase tracking-wider">Explore</span>
          <span className="text-xl">→</span>
        </div>
      </div>

      {/* Top-right accent */}
      <div className="absolute top-0 right-0 w-0 h-0 border-l-[100px] border-t-[100px] border-l-transparent border-t-accent opacity-0 group-hover:opacity-20 transition-opacity" />
    </button>
  )
}
