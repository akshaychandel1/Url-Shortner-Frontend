import { Link, NavLink, useNavigate } from "react-router-dom";


function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");


  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };
  const scrollToContact = () => {

  const section = document.getElementById("contact");

  if(section){

    section.scrollIntoView({
      behavior:"smooth"
    });

  }

};


  const scrollToTestimonials = () => {

    const section = document.getElementById("testimonials");

    if(section){

      section.scrollIntoView({
        behavior:"smooth"
      });

    }

  };



  return (

    <header
      className="
      sticky
      top-0
      z-50
      bg-white/90
      backdrop-blur
      border-b
      border-gray-200
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        h-16
        px-6
        flex
        items-center
        justify-between
        "
      >



        {/* Logo */}

        <Link
          to="/"
          className="
          flex
          items-center
          gap-2
          "
        >


          {/* Logo Icon */}

          <span
            className="
            relative
            h-8
            w-8
            shrink-0
            "
          >

            <span className="absolute left-0 top-0 h-2.5 w-2.5 rounded bg-blue-700"></span>

            <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded bg-blue-700"></span>

            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded bg-blue-700"></span>

            <span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded bg-blue-700"></span>

            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded bg-blue-700"></span>


          </span>



          <span
            className="
            text-2xl
            font-bold
            tracking-tight
            "
          >

            <span className="text-blue-600">
              Short
            </span>

            ify

          </span>


        </Link>






        {/* Menu */}

        <nav
          className="
          hidden
          md:flex
          items-center
          gap-8
          "
        >


          <button

onClick={()=>{

const section = document.getElementById("hero");

if(section){

section.scrollIntoView({

behavior:"smooth"

});

}

}}

className="
text-sm
font-medium
text-gray-600
hover:text-black
transition
"

>

Home

</button>




        




          {/* Testimonials Scroll */}

          <button
            onClick={scrollToTestimonials}
            className="
            text-sm
            font-medium
            text-gray-600
            hover:text-black
            transition
            "
          >
            Testimonials
          </button>





          <button
  onClick={scrollToContact}
  className="
  text-sm
  font-medium
  text-gray-600
  hover:text-black
  transition
  "
>
  Contact
</button>



        </nav>







        {/* Right Buttons */}

        <div
          className="
          flex
          items-center
          gap-3
          "
        >


          {
            !token ? (

              <>

                <Link
                  to="/login"
                  className="
                  text-sm
                  font-medium
                  text-gray-700
                  hover:text-black
                  "
                >
                  Login
                </Link>



                <Link
                  to="/register"
                  className="
                  rounded-xl
                  bg-blue-600
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-white
                  hover:bg-blue-700
                  transition
                  "
                >
                  Sign Up
                </Link>


              </>


            ) : (

              <>

                <button

onClick={()=>{

const section = document.getElementById("dashboard");

if(section){

section.scrollIntoView({
behavior:"smooth"
});

}

}}

className="
rounded-xl
border
border-gray-300
px-4
py-2
text-sm
hover:bg-gray-100
transition
"

>

Dashboard

</button>



                <button
                  onClick={logout}
                  className="
                  rounded-xl
                  bg-red-500
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-white
                  hover:bg-red-600
                  transition
                  "
                >
                  Logout
                </button>


              </>

            )
          }



        </div>



      </div>


    </header>

  );

}


export default Navbar;