import { useContext, useState } from "react"
import Navbar from "../components/Navbar"
import { CartContext } from "../context/CartContext"
import Toast from "../components/Toast"
import { useNavigate } from "react-router-dom"

function Cart() {

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
  } = useContext(CartContext)

  const navigate = useNavigate()

  const [toastMsg, setToastMsg] = useState("")
  const [showToast, setShowToast] = useState(false)

  const showMessage = (msg) => {
    setToastMsg(msg)
    setShowToast(true)
  }

  // Totals
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const delivery = subtotal > 0 ? 99 : 0
  const grandTotal = subtotal + delivery

  // Quantity handlers
  const handleIncrease = (id) => {
    increaseQuantity(id)
    showMessage("Quantity updated 🛒")
  }

  const handleDecrease = (id) => {
    decreaseQuantity(id)
    showMessage("Quantity updated 🛒")
  }

  const handleRemove = (id) => {
    if (window.confirm("Remove this item from cart?")) {
      removeFromCart(id)
      showMessage("Item removed ❌")
    }
  }

  return (
    <div>

      <Navbar />
      <Toast message={toastMsg} show={showToast} setShow={setShowToast} />

      <div className="max-w-6xl mx-auto py-16 px-6">

        <h1 className="text-4xl font-bold mb-10 text-purple-700">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          <div className="text-center py-20">
            <h2 className="text-3xl font-semibold text-gray-600">
              Your cart is empty 🛒
            </h2>
          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* CART ITEMS */}
            <div className="lg:col-span-2 space-y-6">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                 className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white shadow-lg p-5 rounded-2xl"
                >

                  <div className="flex items-center gap-5">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full md:w-28 h-40 md:h-28 object-cover rounded-xl"
                    />

                    <div>
                      <h2 className="text-2xl font-semibold">{item.name}</h2>
                      <p className="text-purple-700 font-bold mt-2">₹{item.price}</p>

                      <div className="flex items-center gap-4 mt-4">

                        <button
                          onClick={() => handleDecrease(item.id)}
                          className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"
                        >
                          -
                        </button>

                        <span className="text-lg font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => handleIncrease(item.id)}
                          className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"
                        >
                          +
                        </button>

                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

            {/* ORDER SUMMARY */}
            <div className="bg-white shadow-xl rounded-3xl p-8 h-fit">

              <h2 className="text-3xl font-bold text-purple-700 mb-8">
                Order Summary
              </h2>

              <div className="flex justify-between text-lg mb-3">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-lg mb-6">
                <span>Delivery</span>
                <span>₹{delivery}</span>
              </div>

              <div className="flex justify-between text-2xl font-bold mb-10 border-t pt-5">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-full text-lg"
              >
                Checkout 🧾
              </button>

            </div>

          </div>

        )}

      </div>
    </div>
  )
}

export default Cart