import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"

function Success() {
  return (
    <div>
      <Navbar />

      <div className="h-[80vh] flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bold text-green-500 mb-6">
          Order Placed 🎉
        </h1>

        <p className="text-xl text-gray-600 mb-10">
          Thank you for shopping with Lumora 💖  
          Your beautiful resin art is on the way!
        </p>

        <Link to="/">
          <button className="bg-purple-700 text-white px-10 py-4 rounded-full text-lg">
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Success