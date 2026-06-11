import { useState } from 'react'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import ProductGrid from './components/ProductGrid'
import Cart from './components/Cart'
import Footer from './components/Footer'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 4999,
      category: 'electronics',
      image: '🎧',
      rating: 4.5,
      description: 'High quality sound with noise cancellation'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 8999,
      category: 'electronics',
      image: '⌚',
      rating: 4.2,
      description: 'Track your fitness and stay connected'
    },
    {
      id: 3,
      name: 'Laptop Stand',
      price: 1999,
      category: 'electronics',
      image: '💻',
      rating: 4.8,
      description: 'Ergonomic aluminum stand for laptops'
    },
    {
      id: 4,
      name: 'Running Shoes',
      price: 5999,
      category: 'fashion',
      image: '👟',
      rating: 4.4,
      description: 'Comfortable and durable running shoes'
    },
    {
      id: 5,
      name: 'Casual T-Shirt',
      price: 1299,
      category: 'fashion',
      image: '👕',
      rating: 4.1,
      description: 'Premium cotton casual t-shirt'
    },
    {
      id: 6,
      name: 'Denim Jeans',
      price: 3499,
      category: 'fashion',
      image: '👖',
      rating: 4.6,
      description: 'Classic blue denim jeans'
    },
    {
      id: 7,
      name: 'Coffee Maker',
      price: 3999,
      category: 'home',
      image: '☕',
      rating: 4.7,
      description: 'Automatic coffee maker with timer'
    },
    {
      id: 8,
      name: 'Desk Lamp',
      price: 1599,
      category: 'home',
      image: '💡',
      rating: 4.3,
      description: 'LED desk lamp with adjustable brightness'
    },
    {
      id: 9,
      name: 'Throw Pillow',
      price: 899,
      category: 'home',
      image: '🛏️',
      rating: 4.5,
      description: 'Soft and cozy throw pillow'
    },
    {
      id: 10,
      name: 'Plant Pot',
      price: 699,
      category: 'home',
      image: '🪴',
      rating: 4.2,
      description: 'Ceramic plant pot for indoor plants'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛍️' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'fashion', name: 'Fashion', icon: '👗' },
    { id: 'home', name: 'Home & Living', icon: '🏠' }
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  const handleAddToCart = (product) => {
    setCart([...cart, product])
  }

  const handleRemoveFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Header cartCount={cart.length} onCartClick={() => setShowCart(!showCart)} />
      
      {showCart ? (
        <Cart items={cart} onRemove={handleRemoveFromCart} />
      ) : (
        <main className="container mx-auto px-4 py-12">
          <div className="text-center mb-12 animate-slideUp">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to ShopHub</h1>
            <p className="text-xl text-gray-600">Discover amazing products with great prices</p>
          </div>

          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <ProductGrid 
            products={filteredProducts}
            onAddToCart={handleAddToCart}
          />
        </main>
      )}
      
      <Footer />
    </div>
  )
}

export default App
