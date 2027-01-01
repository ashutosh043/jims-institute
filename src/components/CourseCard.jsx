function Coursecard({course}){

return(
    <>
    
     <div className="w-100 rounded-lg border p-4 shadow-md">

      <img
        src="{course.image}"
        alt="Course"
        className="h-40 w-full rounded-md object-cover"
      />

 <span className="course-category">
          {course.category}
        </span>

      <h2 className="mt-3 text-xl font-bold">
        {course.title}
      </h2>

      <p className="mt-2 text-sm text-gray-600">
        {course.description}
      </p>

      <p className="mt-3 text-sm">
        Duration: {course.duration}
      </p>

      

    </div>
     
    </>
)

}


export default Coursecard;