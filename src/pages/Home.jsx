import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Footer from "../components/Footer";
import SectionTitle from "../components/SectionTitle";


function Home(){


    return(
        <>
          <Navbar/>
        
         <section
      id="home"
      className="relative bg-[#102B50] text-white overflow-hidden"
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-14">

          {/* Left Content */}
          <div>

            <span className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Admissions Open 2026-27
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Build Your Future
              <span className="text-blue-400 block">
                With Excellence
              </span>
            </h1>

            <p className="text-gray-300 text-base lg:text-lg leading-8 mt-6 max-w-xl">
              Discover your potential with quality education,
              industry-focused programs and opportunities
              that prepare you for tomorrow.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#courses"
                className="bg-blue-500 hover:bg-blue-600 text-white px-7 py-4 rounded-lg font-semibold transition duration-300"
              >
                Explore Courses →
              </a>

              <a
                href="#admissions"
                className="border border-white/40 hover:bg-white hover:text-blue-950 px-7 py-4 rounded-lg font-semibold transition duration-300"
              >
                Apply Now
              </a>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-14 border-t border-white/20 pt-8">

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">25+</h3>
                <p className="text-gray-400 text-xs sm:text-sm mt-2">
                  Years of Excellence
                </p>
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">100+</h3>
                <p className="text-gray-400 text-xs sm:text-sm mt-2">
                  Recruiters
                </p>
              </div>

              <div>
                <h3 className="text-2xl lg:text-3xl font-bold">10K+</h3>
                <p className="text-gray-400 text-xs sm:text-sm mt-2">
                  Alumni
                </p>
              </div>

            </div>

          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="absolute -top-6 -right-6 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>

            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1000"
              alt="College campus"
              className="relative w-full h-[350px] lg:h-[480px] object-cover rounded-2xl shadow-2xl"
            />

            {/* Floating Card */}
            <div className="absolute -bottom-7 -left-5 bg-white text-gray-900 p-5 rounded-xl shadow-xl max-w-xs">
              <h3 className="font-bold text-lg">
                Your Journey Starts Here
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Learn, grow and achieve your career goals.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>

    <Footer/>
        </>
    )

}


export default Home;