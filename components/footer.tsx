'use client'

import { useState } from 'react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="w-full bg-foreground text-card">
      {/* Newsletter Section */}
      <div className="border-b border-border/20 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-black mb-4">Join the Movement</h3>
            <p className="text-muted-foreground max-w-md">
              Get exclusive early access to new drops, special offers, and community events.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-card text-foreground placeholder-muted-foreground focus:outline-none"
              required
            />
            <button
              suppressHydrationWarning
              type="submit"
              className="px-6 py-3 bg-accent text-card font-bold text-sm tracking-wide hover:bg-accent-light transition-colors"
            >
              SUBSCRIBE
            </button>
          </form>

          {subscribed && (
            <div className="text-accent text-sm font-semibold">Thanks for joining!</div>
          )}
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-black mb-4 text-accent">EPITOME</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Redefining streetwear culture. Premium quality. Authentic style.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-sm font-semibold hover:text-accent transition-colors">
                Instagram
              </a>
              <a href="#" className="text-sm font-semibold hover:text-accent transition-colors">
                Twitter
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Shop</h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Collections', 'Sale', 'All Products'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Support</h4>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping Info', 'Returns', 'FAQ'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Legal</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 EPITOME. All rights reserved. | Crafted with care for the culture.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Made for the streets
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
