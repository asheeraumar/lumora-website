import heroImage from "../assets/banner.jpeg"

function Hero() {

  return (

    <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-100">

      {/* BACKGROUND BLUR */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-16 items-center">

        {/* TEXT */}
        <div className="relative z-10">

          <p className="text-pink-500 font-semibold tracking-widest uppercase mb-4">
            Handmade Luxury Resin Art
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-gray-800">

            Crafted
            <span className="bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">
              {" "}with Love
            </span>

          </h1>

          <p className="mt-8 text-lg text-gray-600 leading-8 max-w-xl">

            Discover elegant handcrafted resin creations —
            coasters, bowls, bookmarks, and personalized
            memory preservation art made with passion.

          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-5">

            <button className="bg-gradient-to-r from-purple-700 to-pink-500 text-white px-8 py-4 rounded-full shadow-xl hover:scale-105 transition duration-300">

              Shop Collection ✨

            </button>

            <button className="border-2 border-purple-300 text-purple-700 px-8 py-4 rounded-full hover:bg-purple-50 transition">

              Custom Orders 💎

            </button>

          </div>

        </div>

        {/* IMAGE */}
        <div className="relative flex justify-center">

          <div className="absolute w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-40"></div>

          <img
            src={heroImage}
            alt="Resin Art"
            className="relative z-10 w-full max-w-lg rounded-[40px] shadow-2xl hover:scale-105 transition duration-500"
          />

        </div>

      </div>

    </section>
  )
}

export default Hero