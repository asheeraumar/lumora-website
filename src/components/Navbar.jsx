import { Link } from "react-router-dom"
import logo from "../assets/logo.jpeg"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Navbar() {

  const { cartItems } = useContext(CartContext)

  // total quantity count (important: not just array length)
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-4">

          <img
            src={logo}
            alt="Lumora"
            className="w-16 h-16 rounded-full object-cover shadow-lg"
          />

          <div>
            <h1 className="text-4xl font-bold text-purple-700">
              Lumorà
            </h1>

            <p className="text-gray-500 text-sm">
              Where Art Flows in Resin
            </p>
          </div>

        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10 font-semibold text-gray-700">

          <Link to="/" className="hover:text-purple-600">Home</Link>
          <Link to="/shop" className="hover:text-purple-600">Shop</Link>
          <Link to="/about" className="hover:text-purple-600">About</Link>
          <Link to="/custom" className="hover:text-purple-600">Custom Orders</Link>
          <Link to="/contact" className="hover:text-purple-600">Contact</Link>

        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-2xl text-purple-700">

          <button>🔍</button>

          <button>♡</button>

          {/* CART ICON WITH BADGE */}
          <Link to="/cart" className="relative">

            🛒

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}

          </Link>

        </div>

      </div>

    </nav>
  )
}

export default Navbar