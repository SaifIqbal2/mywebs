export default function Header({ cartCount, onCartClick }) {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg sticky top-0 z-50 animate-slideDown">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
          <span className="text-3xl">🛒</span>
          <h1 className="text-2xl font-bold">ShopHub</h1>
        </div>
        
        <button 
          onClick={onCartClick}
          className="relative flex items-center gap-2 bg-white text-purple-600 px-4 py-2 rounded-full font-semibold hover:bg-purple-100 transition-all transform hover:scale-105"
        >
          <span className="text-xl">🛍️</span>
          Cart ({cartCount})
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold animate-bounce">
              {cartCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  )
}
