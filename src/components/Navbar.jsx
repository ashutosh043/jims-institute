import {useState} from 'react'
import logo from '../assets/logo/logo.png'
 
function Navbar(){

  const [menuOpen, setMenuOpen]  = useState(false);


  const menuClose = ()=>{
    setMenuOpen(false);
  }

 
    return(

        <>
         <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
             <img src={logo} className="w-50"/>
          </a> 

          {/* Navigation Links */}
          <div className={menuOpen ? "active":"hidden md:flex items-center gap-8"}>
            
            <a href="#home" className="text-gray-700 hover:text-blue-900 font-medium transition" onClick={menuClose}>
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-900 font-medium transition" onClick={menuClose}>
              About
            </a>
            <a href="#courses" className="text-gray-700 hover:text-blue-900 font-medium transition" onClick={menuClose}>
              Courses
            </a>
            <a href="#admissions" className="text-gray-700 hover:text-blue-900 font-medium transition" onClick={menuClose}>
              Admissions
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium transition" onClick={menuClose}>
              Contact
            </a>
            
          </div>

          {/* CTA Button */}
          <a
            href="#admissions"
            className="hidden md:inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
         onClick={()=>{
            menuClose();
            document.getElementById('admissions')?.scrollIntoView({
               behavior:"smooth"
            })

         }}>
            Apply Now  
            <span>→</span>
          </a>

          {/* Mobile Menu Icon */}
          <button className="md:hidden flex flex-col gap-1.5 p-2 text-3xl cursor-pointer" aria-label="Toggle navigation"  aria-expended={menuOpen} onClick={()=>{ setMenuOpen(!menuOpen) }}>
               {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>
    </nav>
        </>
    )

}

export default Navbar;