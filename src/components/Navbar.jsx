function Navbar(){
 
    return(

        <>
         <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-2xl font-bold">J</span>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-blue-950">
                JIMS
              </h1>
              <p className="text-xs tracking-widest text-gray-500">
                ROHINI, DELHI
              </p>
            </div>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-900 font-medium transition">
              About
            </a>
            <a href="#courses" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Courses
            </a>
            <a href="#admissions" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Admissions
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <a
            href="#admissions"
            className="hidden md:inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
          >
            Apply Now
            <span>→</span>
          </a>

          {/* Mobile Menu Icon */}
          <button className="md:hidden flex flex-col gap-1.5 p-2">
            <span className="w-7 h-0.5 bg-blue-950"></span>
            <span className="w-7 h-0.5 bg-blue-950"></span>
            <span className="w-7 h-0.5 bg-blue-950"></span>
          </button>

        </div>
      </div>
    </nav>
        </>
    )

}

export default Navbar;