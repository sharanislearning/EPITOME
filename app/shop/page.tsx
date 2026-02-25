import { ProductCard } from '@/components/product-card'
import { allProducts } from '@/lib/products'

export const metadata = {
  title: 'Shop | EPITOME',
  description: 'Browse all EPITOME streetwear products',
}

export default function ShopPage() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full pt-32 pb-20 px-4 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-6 animate-slide-in-up">
            SHOP ALL
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Discover our complete collection of premium streetwear essentials. From apparel to accessories, find everything you need to elevate your style.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="w-full py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((product, idx) => (
              <div
                key={product.id}
                style={{
                  animation: `slideInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${
                    idx * 0.1
                  }s both`,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
