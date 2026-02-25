import { Hero } from '@/components/hero'
import { MovingBanner } from '@/components/moving-banner'
import { ProductGrid } from '@/components/product-grid'
import { BrandStory } from '@/components/brand-story'
import { Lookbook } from '@/components/lookbook'
import { CategoryShowcase } from '@/components/category-showcase'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden pt-20">
      {/* Hero Section */}
      <Hero />

      {/* Moving Banner */}
      <MovingBanner />

      {/* Products Grid */}
      <ProductGrid />

      {/* Brand Story Section */}
      <BrandStory />

      {/* Lookbook Section */}
      <Lookbook />

      {/* Category Showcase */}
      <CategoryShowcase />

      {/* Footer */}
      <Footer />
    </main>
  )
}
