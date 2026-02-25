'use client'

import { useCart } from '@/lib/cart-context'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const subtotal = cartTotal
  const tax = Number((subtotal * 0.1).toFixed(2))
  const shipping = items.length > 0 ? 50 : 0
  const total = subtotal + tax + shipping

  if (!isLoaded) {
    return null
  }

  return (
    <main className="w-full overflow-x-hidden">
      {/* Header */}
      <section className="w-full py-16 px-4 bg-gradient-to-b from-background to-card border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4 animate-slide-in-up">
            YOUR CART
          </h1>
          <p className="text-lg text-muted-foreground">
            {items.length} item{items.length !== 1 ? 's' : ''} in cart
          </p>
        </div>
      </section>

      {items.length === 0 ? (
        // Empty Cart
        <section className="w-full py-32 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-8">
              <svg
                className="w-24 h-24 mx-auto text-muted mb-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Looks like you haven't added anything yet. Start shopping now!
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-4 bg-accent text-card font-bold tracking-wide hover:bg-accent-light transition-colors duration-300"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </section>
      ) : (
        // Cart Items
        <section className="w-full py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Items List */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-6 pb-6 border-b border-border animate-fade-in"
                    >
                      {/* Product Image */}
                      <div className="w-24 h-24 flex-shrink-0 overflow-hidden bg-muted border border-border">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                          <p className="text-accent font-bold text-lg">
                            ₹{item.price}
                          </p>
                        </div>

                        {/* Quantity & Remove */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center border border-border">
                            <button
                              suppressHydrationWarning
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="px-3 py-2 text-foreground hover:bg-muted transition-colors"
                            >
                              −
                            </button>
                            <input
                              suppressHydrationWarning
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(item.id, parseInt(e.target.value))
                              }
                              className="w-12 text-center border-l border-r border-border outline-none bg-transparent"
                            />
                            <button
                              suppressHydrationWarning
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="px-3 py-2 text-foreground hover:bg-muted transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            suppressHydrationWarning
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-700 font-bold text-sm"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>

                      {/* Line Total */}
                      <div className="text-right flex flex-col justify-center">
                        <p className="font-bold text-lg">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <Link
                  href="/shop"
                  className="inline-block mt-8 text-accent font-bold hover:text-accent-light transition-colors"
                >
                  ← Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card border-2 border-foreground p-8">
                  <h2 className="text-2xl font-bold mb-6 tracking-tight">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6 pb-6 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-bold">₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (10%)</span>
                      <span className="font-bold">₹{tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-bold">₹{shipping.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between mb-8">
                    <span className="text-xl font-black">Total</span>
                    <span className="text-2xl font-black text-accent">
                      ₹{total.toFixed(2)}
                    </span>
                  </div>

                  <button
                    suppressHydrationWarning
                    className="w-full py-4 bg-foreground text-card font-bold tracking-wide hover:scale-105 transition-transform duration-300 mb-4"
                  >
                    CHECKOUT
                  </button>

                  <button
                    suppressHydrationWarning
                    onClick={() => clearCart()}
                    className="w-full py-3 border-2 border-foreground text-foreground font-bold tracking-wide hover:bg-muted transition-colors duration-300 text-sm"
                  >
                    CLEAR CART
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
