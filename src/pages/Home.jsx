import {useState} from 'react';
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Footer from "../components/Footer";
import SectionTitle from "../components/SectionTitle";
import AdmissionForm from "../components/AdmissionForm";
import CourseCard from '../components/CourseCard';
import courses from '../data/courses';

function Home() {
     const [selectedCategory, setSelectedCategory] = useState("All")

   const filteredCourses =    setSelectedCategory ==="All" ? courses : courses.filter((courses)=> courses.category)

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

     <section >  
         
         <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">

<SectionTitle  subtitle="Our Programs" title="Explore Our Courses" description="Discover academic programs and learning opportunities."  />

<div className="relative w-full mb-6">
    <svg
      className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <circle cx="11" cy="11" r="7" stroke-width="2"/>
      <path d="m16 16 4 4" stroke-width="2" stroke-linecap="round"/>
    </svg>

    <input
      type="search"
      placeholder="Search courses..."
      className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 text-sm outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 placeholder:text-gray-400"
    />
  </div>


  <div className="flex flex-wrap items-center gap-3">

    <button
      className="px-6 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold shadow-md shadow-blue-100 hover:bg-blue-700 transition-all" onClick={()=>{setSelectedCategory("All")}}
    >
      All
    </button>

    <button
      className="px-6 py-3 rounded-lg border border-gray-200 bg-white text-gray-600 text-sm font-semibold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-all"
     onClick={()=>{setSelectedCategory("Undergraduate")}}>
      Undergraduate
    </button>

    <button
      className="px-6 py-3 rounded-lg border border-gray-200 bg-white text-gray-600 text-sm font-semibold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-all"
    onClick={()=>{setSelectedCategory("Graduate")}}>
      Graduate
    </button>

  </div>
         
         <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6
        sm:grid-cols-2 lg:grid-cols-3 mt-5">



<section className="w-full bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">

 
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-gray-900">
      Explore Our Courses
    </h2>
    <p className="text-sm text-gray-500 mt-2">
      Find the perfect course for your career.
    </p>
  </div>

  
  

</section>


          {

           courses.map((course)=>(
                  <CourseCard  key={course.id}  course={course}  />
           ))

          }

         
                
        </div>
         
         </div>
         

        
     </section>

      <Footer />
    </>
  )

}


export default Home;