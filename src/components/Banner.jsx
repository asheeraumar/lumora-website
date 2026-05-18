
import banner from '../assets/banner.jpeg'
function Banner() {

  return (

    <div className="max-w-7xl mx-auto px-8 py-20">

      <div className="bg-gradient-to-r from-purple-700 to-pink-500 rounded-3xl overflow-hidden shadow-2xl">

       <div className="grid md:grid-cols-2 items-center">

          <div className="p-12 text-white">

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Handcrafted Luxury Resin Art
            </h2>

            <p className="mt-6 text-lg text-pink-100 leading-8">
              Every product is uniquely designed with elegance,
              creativity, and premium craftsmanship.
            </p>

            <button className="mt-10 bg-white text-purple-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Explore Collection
            </button>

          </div>

          <div>

            <img
              src={banner}
              alt="banner"
              className="w-full h-64 md:h-full object-cover"
            />

          </div>

        </div>

      </div>

    </div>

  )
}

export default Banner