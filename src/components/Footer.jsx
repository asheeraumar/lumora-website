function Footer() {

  return (

    <footer className="bg-gradient-to-r from-purple-800 to-pink-600 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* BRAND */}
          <div>

            <h2 className="text-4xl font-bold">
              Lumorà
            </h2>

            <p className="mt-4 text-purple-100 leading-7">
              Handmade resin art crafted with creativity,
              elegance and love ✨
            </p>

          </div>

          {/* LINKS */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-purple-100">

              <li>Home</li>
              <li>Shop</li>
              <li>About</li>
              <li>Contact</li>

            </ul>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Contact
            </h3>

            <p className="text-purple-100">
              Chennai, India
            </p>

            <p className="mt-3 text-purple-100">
              lumoraresinarts@gmail.com
            </p>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-purple-100">

          © 2026 Lumorà Resin Art — Crafted with Love ✨

        </div>

      </div>

      {/* Bottom footer */}
      <div className="text-center py-5 border-t border-purple-500 text-purple-200 text-sm px-4">
        © 2026 Lumorà Resin Art. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer