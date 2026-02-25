'use client'

import { useState } from 'react'
import { useIntersection } from '@/hooks/use-intersection'
import { useCart } from '@/lib/cart-context'

export function ProductGrid() {
  const products = [
    { id: 1, name: 'Oversized Hoodie', price: '₹799', color: 'Cream', badge: 'New', image: '/hoodie.png' },
    { id: 2, name: 'Urban Cargo Pants', price: '₹899', color: 'Black', badge: 'Limited', image: '/pant.png' },
    { id: 3, name: 'Essential Tee', price: '₹499', color: 'White', badge: '', image: '/tee.png' },
    { id: 4, name: 'Utility Jacket', price: '₹999', color: 'Beige', badge: 'Sold Out', image: '/jacket.png' },
    { id: 5, name: 'Streetwear Cap', price: '₹399', color: 'Black', badge: 'New', image: '/cap.png' },
    { id: 6, name: 'Crossbody Bag', price: '₹849', color: 'Cream', badge: 'Limited', image: '/bag.png' },
  ]

  return (
    <section className="w-full py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-foreground mb-4">Latest Collection</h2>
          <div className="w-16 h-1 bg-accent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} delay={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({
  product,
  delay,
}: {
  product: (typeof products)[0] | any
  delay: number
}) {
  const { ref, isVisible } = useIntersection({ threshold: 0.2 })
  const { addToCart } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const numericPrice = parseInt(product.price.replace('₹', ''))

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: numericPrice,
      image: product.image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div
      ref={ref}
      className={`group cursor-pointer transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      style={{ transitionDelay: isVisible ? `${delay * 50}ms` : '0ms' }}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden bg-card border border-border mb-4 h-80">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-foreground opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 right-4 px-3 py-1 bg-accent text-card text-xs font-bold tracking-wider uppercase z-20">
            {product.badge}
          </div>
        )}

        {/* Hover Overlay Dark */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 z-10" />
      </div>

      {/* Product Info */}
      <div>
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-base font-semibold text-accent mb-3">{product.price}</p>
        <button
          suppressHydrationWarning
          onClick={handleAddToCart}
          className={`w-full py-3 font-bold text-sm tracking-wide transition-all duration-300 ${isAdded
              ? 'bg-green-600 text-white'
              : 'bg-foreground text-card hover:bg-accent'
            }`}
        >
          {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
