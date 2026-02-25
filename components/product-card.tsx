'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import { Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="group cursor-pointer animate-fade-in">
      <div className="relative overflow-hidden bg-card border border-border hover:border-accent transition-all duration-300">
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-bold text-sm tracking-wide mb-2 text-foreground line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg font-black text-accent">
              ₹{product.price}
            </span>
          </div>

          {/* Category Badge */}
          <div className="mt-3 mb-4">
            <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1">
              {product.category}
            </span>
          </div>

          {/* Add to Cart Button */}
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
    </div>
  )
}
