'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/product-card'
import { allProducts, getAllCategories } from '@/lib/products'

export default function CollectionPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const categories = getAllCategories()
  const filteredProducts = selectedCategory
    ? allProducts.filter((p) => p.category === selectedCategory)
    : allProducts

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full pt-32 pb-20 px-4 bg-gradient-to-b from-foreground to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-6 text-card animate-slide-in-up">
            CURATED COLLECTIONS
          </h1>
          <p className="text-lg text-card/80 max-w-2xl mx-auto animate-fade-in">
            Explore our carefully curated product collections, each designed to meet different styles and occasions.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="w-full py-16 px-4 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              suppressHydrationWarning
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-3 font-bold text-sm tracking-wide transition-all duration-300 ${selectedCategory === null
                  ? 'bg-accent text-card'
                  : 'bg-background text-foreground border border-border hover:border-accent'
                }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                suppressHydrationWarning
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 font-bold text-sm tracking-wide transition-all duration-300 ${selectedCategory === category
                    ? 'bg-accent text-card'
                    : 'bg-background text-foreground border border-border hover:border-accent'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="text-center mt-6 text-muted-foreground text-sm">
            Showing {filteredProducts.length} product
            {filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="w-full py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                style={{
                  animation: `slideInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 0.1
                    }s both`,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* No Products Message */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl font-bold text-foreground mb-4">
                No products found
              </p>
              <p className="text-muted-foreground">
                Try selecting a different category or browse all products.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
