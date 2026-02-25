'use client'

export function MovingBanner() {
  const items = [
    'PREMIUM QUALITY',
    'ETHICAL PRODUCTION',
    'URBAN CULTURE',
    'LIMITED DROPS',
    'COMMUNITY FIRST',
    'AUTHENTIC STYLE',
  ]

  return (
    <div className="relative w-full bg-foreground text-card py-12 overflow-hidden">
      {/* Animated scroll container */}
      <div className="flex overflow-hidden">
        <div className="animate-infinite-scroll flex gap-12 whitespace-nowrap">
          {items.map((item, idx) => (
            <span key={idx} className="text-2xl font-black tracking-wider flex-shrink-0">
              {item}
            </span>
          ))}
        </div>
        {/* Duplicate for seamless loop */}
        <div className="animate-infinite-scroll flex gap-12 whitespace-nowrap" aria-hidden="true">
          {items.map((item, idx) => (
            <span key={`dup-${idx}`} className="text-2xl font-black tracking-wider flex-shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-foreground to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-foreground to-transparent pointer-events-none" />
    </div>
  )
}
