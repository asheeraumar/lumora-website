import { Link } from "react-router-dom"
import { ShoppingCart, Heart } from "lucide-react"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext)

  return (

    <div className="group bg-white/70 backdrop-blur-lg rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition duration-500 border border-pink-100">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
        />

        {/* HEART */}
        <button className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition">

          <Heart
            className="text-pink-500"
            size={20}
          />

        </button>

        {/* CATEGORY */}
        <span className="absolute top-4 left-4 bg-purple-700 text-white px-4 py-1 rounded-full text-sm">

          {product.category}

        </span>

      </div>

      {/* CONTENT */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-800">

          {product.name}

        </h2>

        <p className="text-pink-500 font-bold text-2xl mt-3">

          ₹{product.price}

        </p>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">

          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-gradient-to-r from-purple-700 to-pink-500 text-white py-3 rounded-full hover:scale-105 transition flex items-center justify-center gap-2"
          >

            <ShoppingCart size={20} />

            Add to Cart

          </button>

          <Link to={`/product/${product.id}`}>

            <button className="border border-purple-300 px-5 py-3 rounded-full hover:bg-purple-50 transition">

              View

            </button>

          </Link>

        </div>

      </div>

    </div>

  )
}

export default ProductCard