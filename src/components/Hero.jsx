function Hero() {

  return (

    <div className="bg-gradient-to-r from-pink-50 to-purple-50 py-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10 px-8">

        <div>

          <h1 className="text-6xl md:text-7xl font-bold text-purple-700 leading-tight">
            Lumorà
          </h1>

          <p className="text-2xl mt-6 text-gray-700">
            Where Art Flows in Resin
          </p>

          <p className="mt-5 text-gray-500 leading-8">
            Discover handcrafted resin creations designed with elegance,
            creativity, and luxury.
          </p>

          <div className="flex gap-5 mt-10">

            <button className="bg-purple-700 text-white px-8 py-4 rounded-full hover:bg-purple-800 transition">
              SHOP NOW
            </button>

            <button className="border-2 border-purple-700 text-purple-700 px-8 py-4 rounded-full hover:bg-purple-100 transition">
              CUSTOM ORDER
            </button>

          </div>

        </div>

        <div>

          <img
            src="/images/bowl1.jpg"
            alt=""
            className="rounded-3xl shadow-xl h-[600px] w-full object-cover"
          />

        </div>

      </div>

    </div>

  )
}

export default Hero