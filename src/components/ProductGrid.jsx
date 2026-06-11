import ProductCard from './ProductCard'

export default function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {products.map((product, index) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart}
          delay={index * 0.1}
        />
      ))}
    </div>
  )
}
