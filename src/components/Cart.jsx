export default function Cart({ items, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const itemCount = {}
  
  items.forEach(item => {
    itemCount[item.id] = (itemCount[item.id] || 0) + 1
  })

  return (
    <main className="container mx-auto px-4 py-12 animate-fadeIn">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Shopping Cart</h1>
      
      {items.length === 0 ? (
        <div className="text-center py-16 animate-slideUp">
          <span className="text-6xl mb-4 block">🛒</span>
          <p className="text-xl text-gray-600 mb-6">Your cart is empty</p>
          <p className="text-gray-500">Start shopping to add items to your cart!</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {Object.entries(itemCount).map(([productId, count]) => {
                const item = items.find(i => i.id === parseInt(productId))
                const itemIndex = items.indexOf(item)
                
                return count === 1 ? (
                  <CartItem 
                    key={productId}
                    item={item}
                    onRemove={() => onRemove(itemIndex)}
                  />
                ) : null
              })}
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-24 animate-slideUp">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping:</span>
                <span className="text-green-600 font-semibold">Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span className="text-purple-600">₹{total.toLocaleString()}</span>
              </div>
            </div>
            
            <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105">
              Checkout
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

function CartItem({ item, onRemove }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4 hover:shadow-lg transition-shadow animate-slideUp">
      <div className="text-5xl">{item.image}</div>
      <div className="flex-1">
        <h3 className="font-bold text-gray-800">{item.name}</h3>
        <p className="text-gray-600 text-sm">{item.description}</p>
      </div>
      <div className="text-right">
        <p className="text-xl font-bold text-purple-600">₹{item.price.toLocaleString()}</p>
        <button
          onClick={onRemove}
          className="text-red-500 hover:text-red-700 font-semibold text-sm mt-2 hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
