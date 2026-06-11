import { useState } from 'react'

export default function ProductCard({ product, onAddToCart, delay }) {
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    onAddToCart(product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1000)
  }

  return (
    <div 
      style={{ animationDelay: `${delay}s` }}
      className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 animate-slideUp"
    >
      <div className="h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-t-lg flex items-center justify-center overflow-hidden hover:scale-110 transition-transform cursor-pointer">
        <span className="text-6xl hover:scale-125 transition-transform">{product.image}</span>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-purple-600">₹{product.price}</span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">⭐</span>
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
          </div>
        </div>
        
        <button
          onClick={handleAddToCart}
          className={`w-full py-2 rounded-lg font-semibold transition-all transform hover:scale-105 ${
            isAdded
              ? 'bg-green-500 text-white'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
          }`}
        >
          {isAdded ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
