export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="animate-fadeIn">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>🛒</span> ShopHub
            </h3>
            <p className="text-gray-400">Your trusted online shopping destination for quality products.</p>
          </div>
          
          <div className="animate-fadeIn">
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          
          <div className="animate-fadeIn">
            <h4 className="font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Electronics</a></li>
              <li><a href="#" className="hover:text-white transition">Fashion</a></li>
              <li><a href="#" className="hover:text-white transition">Home & Living</a></li>
            </ul>
          </div>
          
          <div className="animate-fadeIn">
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 text-2xl">
              <span className="hover:scale-125 transition-transform cursor-pointer">📱</span>
              <span className="hover:scale-125 transition-transform cursor-pointer">📘</span>
              <span className="hover:scale-125 transition-transform cursor-pointer">🐦</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ShopHub. All rights reserved. | Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
