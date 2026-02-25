export interface Product {
  id: number
  name: string
  price: number
  image: string
  category: 'Apparel' | 'Accessories' | 'Footwear' | 'Limited Edition'
  description?: string
  colors?: string[]
  sizes?: string[]
}

export const allProducts: Product[] = [
  // Apparel
  {
    id: 1,
    name: 'Oversized Monogram Hoodie',
    price: 799,
    image: 'https://images.unsplash.com/photo-1556821840-c5b5faf6a305?w=600&h=600&fit=crop',
    category: 'Apparel',
    colors: ['Black', 'Cream', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 2,
    name: 'Urban Cargo Pants',
    price: 899,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop',
    category: 'Apparel',
    colors: ['Black', 'Olive', 'Gray'],
    sizes: ['28', '30', '32', '34', '36', '38'],
  },
  {
    id: 3,
    name: 'Premium Graphic T-Shirt',
    price: 499,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
    category: 'Apparel',
    colors: ['White', 'Black', 'Red', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 4,
    name: 'Streetwear Denim Jacket',
    price: 999,
    image: 'https://images.unsplash.com/photo-1578921149922-fd5aedb60406?w=600&h=600&fit=crop',
    category: 'Apparel',
    colors: ['Black', 'Blue', 'Light Blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 5,
    name: 'Minimal Long Sleeve Tee',
    price: 549,
    image: 'https://images.unsplash.com/photo-1552856563-6b994ffc0d36?w=600&h=600&fit=crop',
    category: 'Apparel',
    colors: ['White', 'Black', 'Gray', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },

  // Accessories
  {
    id: 6,
    name: 'Signature Snapback Cap',
    price: 399,
    image: 'https://images.unsplash.com/photo-1588156979768-99d75d401dd5?w=600&h=600&fit=crop',
    category: 'Accessories',
    colors: ['Black', 'White', 'Navy'],
  },
  {
    id: 7,
    name: 'Premium Leather Belt',
    price: 599,
    image: 'https://images.unsplash.com/photo-1590632537827-7c1ee810fda5?w=600&h=600&fit=crop',
    category: 'Accessories',
    colors: ['Black', 'Brown', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 8,
    name: 'Crossbody Messenger Bag',
    price: 849,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
    category: 'Accessories',
    colors: ['Black', 'Brown', 'Gray'],
  },
  {
    id: 9,
    name: 'Knit Beanie Collection',
    price: 349,
    image: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?w=600&h=600&fit=crop',
    category: 'Accessories',
    colors: ['Black', 'Cream', 'Navy', 'Burgundy'],
  },

  // Footwear
  {
    id: 10,
    name: 'Ultra Boost Sneakers',
    price: 949,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    category: 'Footwear',
    colors: ['Black', 'White', 'Gray'],
    sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
  },
  {
    id: 11,
    name: 'Classic Canvas Lows',
    price: 649,
    image: 'https://images.unsplash.com/photo-1560769132-1800da9cb624?w=600&h=600&fit=crop',
    category: 'Footwear',
    colors: ['White', 'Black', 'Navy'],
    sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
  },
  {
    id: 12,
    name: 'Premium High Tops',
    price: 899,
    image: 'https://images.unsplash.com/photo-1556090243-94d5c924555f?w=600&h=600&fit=crop',
    category: 'Footwear',
    colors: ['Black', 'White', 'Red'],
    sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
  },

  // Limited Edition
  {
    id: 13,
    name: 'Collector\'s Collaboration Tee',
    price: 699,
    image: 'https://images.unsplash.com/photo-1503341155488-ce86ff1bfa29?w=600&h=600&fit=crop',
    category: 'Limited Edition',
    colors: ['Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 14,
    name: 'Artist Edition Hoodie',
    price: 999,
    image: 'https://images.unsplash.com/photo-1556821840-a0fdc25e2a8d?w=600&h=600&fit=crop',
    category: 'Limited Edition',
    colors: ['Cream', 'Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 15,
    name: 'Exclusive Capsule Jacket',
    price: 1000,
    image: 'https://images.unsplash.com/photo-1539533057440-7bf5488db335?w=600&h=600&fit=crop',
    category: 'Limited Edition',
    colors: ['Black', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
]

export function getProductsByCategory(category: string): Product[] {
  return allProducts.filter((p) => p.category === category)
}

export function getProductById(id: number): Product | undefined {
  return allProducts.find((p) => p.id === id)
}

export function getAllCategories(): string[] {
  return [...new Set(allProducts.map((p) => p.category))]
}
