import { useParams, useNavigate } from "react-router-dom"
import products from "../data/products"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useEffect } from "react"

function ProductDetails() {
  useEffect(() => {

  window.scrollTo(0, 0)

}, [])

  const { id } = useParams()
  const navigate = useNavigate()

  const { addToCart } = useContext(CartContext)

  const product = products.find(
    (item) => item.id === parseInt(id)
  )

  if (!product) {
    return <h1>Product not found</h1>
  }
  

  return (

    <div className="bg-pink-50 min-h-screen">

      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <div className="bg-white rounded-[40px] shadow-xl overflow-hidden">

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
            />

          </div>

          {/* DETAILS */}
          <div>

            <p className="text-pink-500 font-semibold uppercase tracking-widest">

              {product.category}

            </p>

            <h1 className="text-5xl font-bold text-gray-800 mt-4 leading-tight">

              {product.name}

            </h1>

            <p className="text-4xl font-bold text-purple-700 mt-6">

              ₹{product.price}

            </p>

            <p className="mt-8 text-gray-600 leading-8 text-lg">

              This handcrafted resin artwork is uniquely designed
              with premium materials and elegant finishing.
              Perfect for gifting, home decor, and preserving memories.

            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-5 mt-10">

              <button
                onClick={() => addToCart(product)}
                className="bg-gradient-to-r from-purple-700 to-pink-500 text-white px-10 py-4 rounded-full text-lg hover:scale-105 transition"
              >

                Add to Cart 🛒

              </button>

              <button
                onClick={() => navigate("/cart")}
                className="border-2 border-purple-700 text-purple-700 px-10 py-4 rounded-full text-lg hover:bg-purple-700 hover:text-white transition"
              >

                Go to Cart

              </button>

            </div>

            {/* EXTRA INFO */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6">

              <div className="bg-white p-6 rounded-3xl shadow-md text-center">

                <h3 className="font-bold text-purple-700 text-xl">
                  Handmade
                </h3>

                <p className="text-gray-500 mt-2 text-sm">
                  Crafted with love
                </p>

              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md text-center">

                <h3 className="font-bold text-purple-700 text-xl">
                  Premium
                </h3>

                <p className="text-gray-500 mt-2 text-sm">
                  High quality resin
                </p>

              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md text-center">

                <h3 className="font-bold text-purple-700 text-xl">
                  Unique
                </h3>

                <p className="text-gray-500 mt-2 text-sm">
                  One-of-a-kind art
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </div>

  )
}

export default ProductDetails