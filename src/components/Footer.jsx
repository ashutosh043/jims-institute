function Footer(){
    return(
        <footer className="bg-[#102B50] text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold tracking-wide">
              JIMS
            </h2>

            <p className="text-sm text-gray-300 mt-2 tracking-widest">
              ROHINI, DELHI
            </p>

            <p className="text-gray-300 text-sm leading-7 mt-6">
              Empowering students with quality education,
              professional skills and opportunities to
              build a successful future.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition">f</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 transition">i</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 transition">in</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition">▶</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-300 text-sm">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#courses" className="hover:text-white transition">Our Courses</a></li>
              <li><a href="#admissions" className="hover:text-white transition">Admissions</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Our Courses
            </h3>

            <ul className="space-y-4 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">MBA</a></li>
              <li><a href="#" className="hover:text-white transition">PGDM</a></li>
              <li><a href="#" className="hover:text-white transition">BBA</a></li>
              <li><a href="#" className="hover:text-white transition">BCA</a></li>
              <li><a href="#" className="hover:text-white transition">MCA</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Contact Us
            </h3>

            <ul className="space-y-5 text-gray-300 text-sm">

              <li>
                <p className="text-white font-medium mb-1">
                  Address
                </p>
                <p className="leading-6">
                  JIMS Rohini, Delhi, India
                </p>
              </li>

              <li>
                <p className="text-white font-medium mb-1">
                  Phone
                </p>
                <a href="tel:+911234567890" className="hover:text-white">
                  +91 12345 67890
                </a>
              </li>

              <li>
                <p className="text-white font-medium mb-1">
                  Email
                </p>
                <a href="mailto:info@example.com" className="hover:text-white">
                  info@example.com
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Newsletter */}
        <div className="mt-16 border-t border-white/20 pt-10">

          <div className="flex flex-col md:flex-row justify-between gap-6">

            <div>
              <h3 className="text-xl font-semibold">
                Stay Updated With JIMS
              </h3>

              <p className="text-gray-300 text-sm mt-2">
                Get the latest updates about courses and admissions.
              </p>
            </div>

            <form className="flex w-full md:max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full min-w-0 px-4 py-3 rounded-l-lg text-gray-900 outline-none"
              />

              <button
                type="submit"
                className="bg-blue-500 px-5 py-3 rounded-r-lg font-semibold hover:bg-blue-600 transition"
              >
                Subscribe
              </button>
            </form>

          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} JIMS Rohini. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
          </div>

        </div>

      </div>
    </footer>
    )
}

export default Footer;