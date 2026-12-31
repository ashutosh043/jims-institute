function Button({children, onClick, type }){
    return(
        <>


<button type={type} onClick={onClick} class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
  {children}
</button>

          
        </>
    )
}


export default Button; 