import { Link } from "react-router-dom"
import logo from "../assets/logo.jpeg"

function Welcome() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50">

      <div className="text-center px-6">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={logo}
            alt="Lumorà"
            className="w-32 h-32 rounded-full object-cover shadow-xl border-4 border-purple-200"
          />
        </div>

        {/* Brand Name */}
        <h1 className="text-5xl md:text-6xl font-bold text-purple-700 mb-4">
          Lumorà
        </h1>

        {/* Slogan */}
        <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Where Art Flows in Resin ✨  
          Handcrafted beauty made with love and elegance.
        </p>

        {/* Button */}
        <Link to="/home">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full text-lg shadow-lg transition transform hover:scale-105">
            Let’s Get Started 🚀
          </button>
        </Link>

      </div>

    </div>
  )
}

export default Welcome