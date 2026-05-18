import products from '../data/products'

import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Categories from '../components/Categories'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

function Home() {

  return (

    <div>

      <Navbar />

      <Banner />

      <Categories />

      <div className="max-w-7xl mx-auto py-20 px-8">

        <h2 className="text-4xl font-bold text-center mb-10 text-purple-700">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      </div>

      <Footer />

    </div>

  )
}

export default Home