import { Link } from "react-router-dom"
import { ShoppingCart, Heart, Menu } from "lucide-react"
import logo from "../assets/logo.jpeg"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Navbar() {

  const { cartItems } = useContext(CartContext)

  // TOTAL CART ITEMS
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (

    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-pink-100 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">

          <img
            src={logo}
            alt="Lumora"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">
              Lumorà
            </h1>

            <p className="text-xs text-gray-500 -mt-1">
              Resin Art Studio
            </p>
          </div>

        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium">

          <a href="#shop" className="hover:text-pink-500 transition">
            Shop
          </a>

          <a href="#categories" className="hover:text-pink-500 transition">
            Categories
          </a>

          <a href="#about" className="hover:text-pink-500 transition">
            About
          </a>

          <a href="#contact" className="hover:text-pink-500 transition">
            Contact
          </a>

        </div>

        {/* ICONS */}
        <div className="flex items-center gap-5">

          {/* WISHLIST */}
          <button className="hidden md:block hover:scale-110 transition">

            <Heart
              className="text-pink-500"
              size={24}
            />

          </button>

          {/* CART */}
          <Link
            to="/cart"
            className="relative hover:scale-110 transition"
          >

            <ShoppingCart
              className="text-purple-700"
              size={26}
            />

            {/* CART COUNT */}
            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">

              {totalItems}

            </span>

          </Link>

          {/* MOBILE MENU */}
          <button className="md:hidden">

            <Menu
              className="text-purple-700"
              size={28}
            />

          </button>

        </div>

      </div>

    </nav>
  )
}

export default Navbar