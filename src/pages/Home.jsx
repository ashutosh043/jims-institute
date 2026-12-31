import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Footer from "../components/Footer";
import SectionTitle from "../components/SectionTitle";
import AdmissionForm from "../components/AdmissionForm";


function Home() {

  const onClick = () => {
    alert('Working Button')
  }

  return (
    <>
      <Navbar />
      <section
        id="home"
        className="relative bg-[#102B50] text-white overflow-hidden"
      >
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-14">

            {/* LEFT CONTENT */}
            <div>

              {/* Admission Badge */}
              <span className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                Admissions Open 2026-27
              </span>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Build Your Future
                <span className="text-blue-400 block">
                  With Excellence
                </span>
              </h1>

              {/* Description */}
              <p className="text-gray-300 text-base lg:text-lg leading-8 mt-6 max-w-xl">
                Discover your potential with quality education,
                industry-focused programs and opportunities
                that prepare you for tomorrow.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mt-9">

                <button
                  type="button"
                  onClick={onClick}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-lg font-semibold transition duration-300 shadow-lg shadow-blue-600/20"
                >
                  Explore Courses →
                </button>

                <a
                  href="#admissions"
                  className="border border-white/40 hover:bg-white hover:text-blue-950 px-7 py-4 rounded-lg font-semibold transition duration-300"
                >
                  Apply Now
                </a>

              </div>

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-6 mt-14 border-t border-white/20 pt-8">

                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold">
                    25+
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2">
                    Years of Excellence
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold">
                    100+
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2">
                    Recruiters
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold">
                    10K+
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2">
                    Alumni
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT SIDE - ADMISSION FORM */}
            <div id="admissions" className="relative">
<AdmissionForm/>
           

            </div>

          </div>

        </div>
      </section>
      <Footer />
    </>
  )

}


export default Home;