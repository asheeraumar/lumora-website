import bowl from "../assets/products/bowl1.jpeg"
import coaster from "../assets/products/coaster1.jpeg"
import bookmark from "../assets/products/bookmark1.jpeg"
import memory from "../assets/products/memory1.jpeg"

function Categories() {

  const categories = [

    {
      name: "Bowls",
      image: bowl,
      description: "Elegant handcrafted resin bowls"
    },

    {
      name: "Coasters",
      image: coaster,
      description: "Luxury resin coasters for your table"
    },

    {
      name: "Bookmarks",
      image: bookmark,
      description: "Creative artistic resin bookmarks"
    },

    {
      name: "Memory Preservation",
      image: memory,
      description: "Preserve your precious memories forever"
    }

  ]

  return (

    <section
      id="categories"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      {/* TITLE */}
      <div className="text-center mb-16">

        <p className="text-pink-500 font-semibold tracking-widest uppercase">

          Our Collection

        </p>

        <h2 className="text-5xl font-bold text-gray-800 mt-4">

          Shop by
          <span className="bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">
            {" "}Category
          </span>

        </h2>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {categories.map((category, index) => (

          <div
            key={index}
            className="group relative overflow-hidden rounded-[35px] shadow-xl hover:shadow-2xl transition duration-500 cursor-pointer"
          >

            {/* IMAGE */}
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-96 object-cover group-hover:scale-110 transition duration-700"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-0 p-8 text-white">

              <h3 className="text-3xl font-bold">

                {category.name}

              </h3>

              <p className="mt-3 text-sm text-gray-200 leading-6">

                {category.description}

              </p>

              <button className="mt-6 bg-white text-purple-700 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">

                Explore ✨

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Categories