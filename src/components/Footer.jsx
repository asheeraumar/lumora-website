import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="bg-purple-700 text-white mt-20">
      
      {/* Top footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 
                      grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-bold">Lumorà</h2>
          <p className="mt-4 text-sm text-purple-100">
            Handmade resin art crafted with love and creativity.
          </p>
        </div>

        {/* Shop */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-lg">Shop</h3>
          <ul className="mt-3 space-y-2 text-purple-100">
            <li><Link to="/products" className="hover:text-white">Coasters</Link></li>
            <li><Link to="/products" className="hover:text-white">Bowls</Link></li>
            <li><Link to="/products" className="hover:text-white">Bookmarks</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-lg">Company</h3>
          <ul className="mt-3 space-y-2 text-purple-100">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/custom" className="hover:text-white">Custom Orders</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-lg">Support</h3>
          <ul className="mt-3 space-y-2 text-purple-100">
            <li><Link to="/help" className="hover:text-white">Help Center</Link></li>
            <li><Link to="/shipping" className="hover:text-white">Shipping</Link></li>
            <li><Link to="/returns" className="hover:text-white">Returns</Link></li>
          </ul>
        </div>

      </div>

      {/* Bottom footer */}
      <div className="text-center py-5 border-t border-purple-500 text-purple-200 text-sm px-4">
        © 2026 Lumorà Resin Art. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer