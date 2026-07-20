import React from "react";

import {
    ArrowRight,
    ShieldCheck
} from "lucide-react";


import {
    FaInstagram,
    FaLinkedinIn
} from "react-icons/fa";
import { Link } from "react-router-dom";





const Footer:React.FC = () => {



    const socialLinks = [

        {
            icon:FaInstagram,
            link:"https://www.instagram.com/akshay_chandel7/"
        },


        {
            icon:FaLinkedinIn,
            link:"https://www.linkedin.com/in/akshay-chandel-682a71266/"
        }

    ];





    return (

        <footer
        className="
        relative
        overflow-hidden
        bg-white
        "
        >



            <div
            className="
            mx-auto
            max-w-[1480px]
            px-6
            py-14
            lg:px-16
            "
            >



                <div
                className="
                overflow-hidden
                border
                border-slate-200
                bg-gradient-to-br
                from-white
                via-slate-50
                to-blue-50/40
                "
                >






                    {/* TOP */}


                    <div
                    className="
                    grid
                    lg:grid-cols-[1.2fr_1fr]
                    border-b
                    border-slate-200
                    "
                    >






                        {/* LEFT CONTENT */}


                        <div
                        className="
                        p-8
                        lg:p-12
                        border-b
                        lg:border-b-0
                        lg:border-r
                        border-slate-200
                        "
                        >




                            {/* LOGO */}


                            <div
                            className="
                            flex
                            items-center
                            gap-3
                            mb-8
                            "
                            >


                                <div
                                className="
                                grid
                                grid-cols-2
                                gap-1
                                "
                                >

                                    {
                                        Array(4)
                                        .fill(0)
                                        .map((_,i)=>(

                                            <span
                                            key={i}
                                            className="
                                            h-3
                                            w-3
                                            bg-blue-700
                                            "
                                            />

                                        ))
                                    }


                                </div>




                                <span
                                className="
                                text-2xl
                                font-bold
                                text-slate-950
                                "
                                >
                                    Shortify
                                </span>



                            </div>






                            <span
                            className="
                            inline-flex
                            border
                            border-slate-200
                            bg-white
                            px-3
                            py-1
                            text-xs
                            uppercase
                            tracking-[0.18em]
                            text-slate-500
                            "
                            >

                                Updates

                            </span>







                            <h3
                            className="
                            mt-6
                            max-w-lg
                            text-4xl
                            font-semibold
                            tracking-tight
                            text-slate-950
                            sm:text-5xl
                            "
                            >

                                Build smarter links

                                <span
                                className="
                                text-blue-600
                                "
                                >

                                    {" "}faster.

                                </span>


                            </h3>






                            <p
                            className="
                            mt-5
                            max-w-md
                            leading-7
                            text-slate-500
                            "
                            >

                                Create short links, generate QR codes
                                and track every click with powerful analytics.

                            </p>








                            <div
                            className="
                            mt-8
                            flex
                            max-w-md
                            gap-3
                            "
                            >


                                <input

                                placeholder="Email address"

                                className="
                                h-12
                                flex-1
                                border
                                border-slate-200
                                bg-white
                                px-4
                                outline-none
                                focus:border-blue-600
                                "

                                />




                                <button

                                className="
                                flex
                                items-center
                                gap-2
                                bg-blue-600
                                px-5
                                font-semibold
                                text-white
                                transition
                                hover:bg-blue-700
                                "

                                >

                                    Subscribe

                                    <ArrowRight size={16}/>


                                </button>


                            </div>









                            {/* SOCIAL */}


                            <div
                            className="
                            mt-8
                            flex
                            gap-3
                            "
                            >

                                {
                                    socialLinks.map((item,index)=>{


                                        const Icon=item.icon;


                                        return(

                                            <a

                                            key={index}

                                            href={item.link}

                                            target="_blank"

                                            rel="noopener noreferrer"


                                            className="
                                            flex
                                            h-11
                                            w-11
                                            items-center
                                            justify-center
                                            border
                                            border-slate-200
                                            bg-white
                                            text-slate-500
                                            transition
                                            hover:-translate-y-1
                                            hover:text-blue-600
                                            "

                                            >


                                                <Icon size={18}/>


                                            </a>


                                        )


                                    })
                                }


                            </div>





                        </div>














                        {/* CENTER BRAND */}


                        <div

                        className="
                        relative
                        flex
                        min-h-[350px]
                        items-center
                        justify-center
                        "

                        >


                            <div
                            className="
                            absolute
                            inset-0
                            bg-[linear-gradient(to_right,rgba(226,232,240,.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,.7)_1px,transparent_1px)]
                            bg-[size:45px_45px]
                            "
                            />





                            <div
                            className="
                            relative
                            grid
                            grid-cols-3
                            gap-3
                            "
                            >


                                {
                                    Array(9)
                                    .fill(0)
                                    .map((_,i)=>(


                                        <span
                                        key={i}
                                        className={`
                                        h-12
                                        w-12
                                        ${
                                            i===0 ||
                                            i===4 ||
                                            i===8
                                            ?
                                            "bg-blue-600 shadow-lg"
                                            :
                                            "bg-blue-100"
                                        }
                                        `}
                                        />

                                    ))
                                }



                            </div>


                        </div>





                    </div>









                    {/* BIG BRAND */}



                    <div
                    className="
                    grid
                    lg:grid-cols-2
                    border-b
                    border-slate-200
                    "
                    >


                        <div
                        className="
                        px-8
                        py-12
                        lg:px-12
                        border-b
                        lg:border-b-0
                        lg:border-r
                        border-slate-200
                        "
                        >

                            <h2
                            className="
                            text-[80px]
                            lg:text-[100px]
                            font-black
                            leading-none
                            tracking-tighter
                            text-slate-950
                            "
                            >

                                SHORTIFY

                            </h2>


                        </div>





                        <div
                        className="
                        flex
                        items-end
                        px-8
                        py-12
                        lg:px-12
                        "
                        >

                            <p
                            className="
                            text-5xl
                            lg:text-5xl
                            font-black
                            leading-none
                            text-blue-600
                            "
                            >

                                SMART LINKS

                                <br/>

                                SIMPLE GROWTH


                            </p>


                        </div>



                    </div>









                    {/* BOTTOM */}



                    <div
                    className="
                    flex
                    flex-col
                    gap-5
                    px-8
                    py-7
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                    "
                    >



                        <div
                        className="
                        flex
                        items-center
                        gap-3
                        text-sm
                        text-slate-500
                        "
                        >


                            <span
                            className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            bg-blue-50
                            text-blue-600
                            "
                            >

                                <ShieldCheck size={16}/>

                            </span>


                            © 2026 Shortify. All rights reserved.


                        </div>






                        <div
                        className="
                        flex
                        gap-6
                        text-sm
                        text-slate-500
                        "
                        >

                           <Link 
to="/privacy"
className="hover:text-blue-600 transition"
>
Privacy
</Link>


<Link 
to="/terms"
className="hover:text-blue-600 transition"
>
Terms
</Link>

                           


                        </div>



                    </div>






                </div>



            </div>



        </footer>

    )

}


export default Footer;