import {useState} from 'react';



function AdmissionForm(){

    const [formData, setFormData] = useState({
        name:"",
        phone:"",
        email:"",
        course:"",
        city:""

    });

    const [message, setMessage] = useState("")


    const handleChange = (event)=>{

      const {name,value} = event.target;

      setFormData({
        ...formData,
        [name]:value
      })
   
         
    }

    const handleSubmit = (ev)=>{
           ev.preventDefault();

           setMessage(
             `Thank you ${formData.name}! Your enquiry has been captured in this demo.`
           
            );


            setFormData({
              name:"",
              phone:"",
              email:"",
              course:"",
              city:""
            })


     

    }


    return(
        <>

           {/* Decorative Glow */}
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>

              {/* Form Card */}
              <div className="relative bg-white text-gray-900 p-7 sm:p-9 rounded-2xl shadow-2xl max-w-xl mx-auto">

                {/* Form Heading */}
                <div className="mb-7">

                  <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">
                    Admission Enquiry
                  </span>

                  <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                    Start Your Journey Today
                  </h2>

                  <p className="text-gray-500 text-sm mt-2 leading-6">
                    Fill in your details and our admission counsellor
                    will contact you shortly.
                  </p>

                </div>

                {/* Form */}
                <form
                  className="space-y-5" onSubmit={handleSubmit}
                  
                >

                  {/* Student Name */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Student Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Mobile Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required  value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  {/* Course */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Interested Course
                    </label>

                    <select
                      name="course"
                      defaultValue=""
                      required
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-white text-gray-600"
                    >
                      <option value="" disabled>
                        Select a course
                      </option>

                      <option value="BBA">BBA</option>
                      <option value="BCA">BCA</option>
                      <option value="MBA">MBA</option>
                      <option value="MCA">MCA</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>


                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      placeholder="Enter your city"
                      value={formData.city}
                      required
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition duration-300 shadow-lg shadow-blue-600/20"
                  >
                    Submit Enquiry →
                  </button>

                  {/* Privacy Text */}
                  <p className="text-xs text-gray-400 text-center leading-5">
                    By submitting this form, you agree to be contacted
                    by our admission team.
                  </p>

                </form>

{message && <p className="success-message">{message}</p> }
              </div>
         
        </>
    )
}

export default AdmissionForm;