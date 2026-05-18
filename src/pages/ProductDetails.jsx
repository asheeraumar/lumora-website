import { useParams } from "react-router-dom"

import { useEffect, useContext } from "react"

import Navbar from "../components/Navbar"

import products from "../data/products"

import { FaStar } from "react-icons/fa"

import { CartContext } from "../context/CartContext"

function ProductDetails() {

  const { id } = useParams()

  const product = products.find(
    (item) => item.id === parseInt(id)
  )

  const { addToCart } = useContext(CartContext)

  // Scroll to top when opening product page
  useEffect(() => {

    window.scrollTo(0, 0)

  }, [])

  if (!product) {

    return (
      <h1 className="text-center mt-20 text-3xl">
        Product not found
      </h1>
    )

  }

  return (

    <div className="bg-pink-50 min-h-screen">

      <Navbar />

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-8 py-10 grid md:grid-cols-2 gap-16 items-center">

        {/* Product Image */}
        <div className="flex justify-center">

          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-sm h-[350px] object-cover rounded-3xl shadow-xl mx-auto hover:scale-105 transition duration-500"
          />

        </div>

        {/* Product Info */}
        <div>

          <h1 className="text-5xl font-bold text-purple-700 mb-4">
            {product.name}
          </h1>

          {/* Category */}
          <p className="text-lg text-gray-500 mb-4">
            {product.category}
          </p>

          {/* Ratings */}
          <div className="flex items-center gap-2 text-yellow-400 mb-6">

            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />

            <span className="text-gray-500">
              (20 reviews)
            </span>

          </div>

          {/* Price */}
          <p className="text-3xl text-pink-600 font-semibold mb-6">
            ₹{product.price}
          </p>

          {/* Description */}
          <p className="text-gray-600 leading-7 mb-10">

            Beautiful handcrafted resin art made with premium
            materials and artistic detailing. Perfect for gifting,
            decor, and preserving memories forever.

          </p>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap">

            <button
              onClick={() => addToCart(product)}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full text-lg shadow-lg"
            >

              Add to Cart 🛒

            </button>

            <button className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-full text-lg shadow-lg">

              Buy Now

            </button>

          </div>

        </div>

      </div>

      {/* Related Products */}
      <div className="max-w-7xl mx-auto px-8 pb-20">

        <h2 className="text-4xl font-bold text-center mb-10 text-purple-700">

          You May Also Like

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 4)
            .map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-60 w-full object-cover"
                />

                <div className="p-4">

                  <h3 className="text-xl font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-purple-700 font-bold mt-2">
                    ₹{item.price}
                  </p>

                </div>

              </div>

            ))}

        </div>

      </div>

    </div>

  )
}

export default ProductDetails