import { useState } from "react"

function Checkout() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    phone: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Order Placed Successfully 💜")
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">

      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Billing Form */}
        <form 
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 md:p-8 space-y-5"
        >

          <h2 className="text-2xl font-semibold mb-4">
            Shipping Details
          </h2>

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <textarea
            name="address"
            placeholder="Full Address"
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
              required
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              name="pincode"
              placeholder="Pincode"
              onChange={handleChange}
              required
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg text-lg font-semibold mt-4">
            Place Order
          </button>
        </form>


        {/* Order Summary */}
        <div className="bg-purple-50 shadow-lg rounded-2xl p-6 md:p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Order Summary
          </h2>

          <div className="space-y-4 text-gray-700">

            <div className="flex justify-between">
              <span>Resin Coasters Set</span>
              <span>₹799</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹50</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹849</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Checkout