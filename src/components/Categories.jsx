function Categories() {

  const categories = [
    'Coasters',
    'Bowls',
    'Bookmarks',
    'Memory Preservation'
  ]

  return (

    <div className="max-w-7xl mx-auto px-8 py-16">

      <h2 className="text-5xl font-bold text-center text-purple-700">
        Categories
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

        {categories.map((item, index) => (

          <div
            key={index}
            className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl py-10 text-center shadow hover:scale-105 transition cursor-pointer"
          >

            <h3 className="text-xl font-semibold text-purple-700">
              {item}
            </h3>

          </div>

        ))}

      </div>

    </div>

  )
}

export default Categories