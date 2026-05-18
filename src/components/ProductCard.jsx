import { useContext } from 'react'

import { CartContext } from '../context/CartContext'

import { Link } from 'react-router-dom'

function ProductCard({ product }) {

  const {
    addToCart,
    showPopup
  } = useContext(CartContext)

  return (

    <div className="relative">

      {/* POPUP */}
      {showPopup && (

        <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50">

          Product Added To Cart ✅

        </div>

      )}

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition">

        <Link to={`/product/${product.id}`}>

          <img
            src={product.image}
            alt={product.name}
            className="h-72 w-full object-cover"
          />

        </Link>

        <div className="p-5">

          <h3 className="text-2xl font-semibold">
            {product.name}
          </h3>

          <p className="text-gray-500 mt-2">
            {product.category}
          </p>

          <p className="mt-3 text-lg font-bold text-purple-700">
            ₹{product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="mt-5 bg-purple-600 text-white px-5 py-2 rounded-xl hover:bg-purple-700"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>

  )
}

export default ProductCard