import React from "react";
import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";


interface TestimonialType {

    name:string;
    role:string;
    image:string;
    text:string;
    style:string;

}



const testimonials:TestimonialType[] = [

    {
        name:"Arjun Sharma",
        role:"Founder, GrowthLabs",
        image:"https://i.pravatar.cc/150?img=12",
        text:"Shortify helped us manage thousands of links easily. Analytics and QR tracking made our campaigns much smarter.",
        style:"xl:-rotate-2"
    },


    {
        name:"Sarah Wilson",
        role:"Marketing Lead, NovaTech",
        image:"https://i.pravatar.cc/150?img=47",
        text:"The real-time click tracking is amazing. We finally understand where our audience is coming from.",
        style:"xl:rotate-1"
    },


    {
        name:"Rahul Mehta",
        role:"Creator",
        image:"https://i.pravatar.cc/150?img=33",
        text:"Creating branded short links and QR codes has never been this simple. Beautiful product.",
        style:"xl:-rotate-1"
    },


    {
        name:"Emma Davis",
        role:"Product Manager",
        image:"https://i.pravatar.cc/150?img=45",
        text:"Shortify gives our team powerful insights while keeping everything extremely simple.",
        style:"xl:rotate-2"
    }

];





const Testimonial:React.FC = () => {


    return (

        <section
         id="testimonials"
            className="
            relative
            overflow-hidden
            bg-white
            py-24
            "
        >



            {/* Background Glow */}


            <div
                className="
                pointer-events-none
                absolute
                left-1/2
                top-0
                h-[450px]
                w-[450px]
                -translate-x-1/2
                rounded-full
                bg-blue-500/10
                blur-[120px]
                "
            />





            <div
                className="
                relative
                mx-auto
                max-w-[1400px]
                px-6
                lg:px-16
                "
            >





                {/* HEADER */}


                <div
                    className="
                    mb-16
                    grid
                    gap-8
                    md:grid-cols-2
                    md:items-end
                    "
                >


                    <div>


                        <div
                            className="
                            mb-5
                            flex
                            items-center
                            gap-2
                            text-xs
                            font-semibold
                            uppercase
                            tracking-[0.15em]
                            text-blue-600
                            "
                        >

                            <Sparkles
                                size={16}
                            />

                            Testimonials


                        </div>





                        <h2
                            className="
                            text-4xl
                            font-semibold
                            tracking-tight
                            text-slate-950
                            sm:text-5xl
                            lg:text-6xl
                            "
                        >

                            Trusted by creators
                            
                            <span
                                className="
                                text-blue-600
                                "
                            >

                                {" "}worldwide.

                            </span>


                        </h2>



                    </div>





                    <p
                        className="
                        max-w-md
                        text-base
                        leading-7
                        text-slate-500
                        md:justify-self-end
                        "
                    >

                        See how teams use Shortify to create smarter links,
                        track performance and grow their audience.


                    </p>


                </div>









                {/* CARDS */}


                <div
                    className="
                    grid
                    gap-6
                    md:grid-cols-2
                    xl:grid-cols-4
                    "
                >



                    {
                        testimonials.map((item,index)=>(


                            <motion.article

                                key={index}


                                initial={{
                                    opacity:0,
                                    y:40
                                }}


                                whileInView={{
                                    opacity:1,
                                    y:0
                                }}


                                viewport={{
                                    once:true
                                }}


                                transition={{
                                    duration:0.5,
                                    delay:index*0.1
                                }}



                                whileHover={{
                                    y:-10,
                                    scale:1.03
                                }}



                                className={`
                                relative
                                border
                                border-slate-200
                                bg-white
                                p-8
                                shadow-[0_24px_70px_rgba(15,23,42,0.07)]
                                transition
                                ${item.style}
                                `}
                            >





                                {/* Quote Icon */}


                                <Quote
                                    size={34}
                                    className="
                                    mb-6
                                    fill-blue-100
                                    text-blue-600
                                    "
                                />







                                <p
                                    className="
                                    text-lg
                                    leading-8
                                    text-slate-900
                                    "
                                >

                                    “{item.text}”

                                </p>









                                {/* USER */}


                                <div
                                    className="
                                    mt-12
                                    flex
                                    items-center
                                    gap-4
                                    "
                                >


                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="
                                        h-12
                                        w-12
                                        rounded-full
                                        object-cover
                                        ring-1
                                        ring-slate-200
                                        "
                                    />



                                    <div>


                                        <p
                                            className="
                                            text-sm
                                            font-semibold
                                            text-slate-950
                                            "
                                        >

                                            {item.name}

                                        </p>



                                        <p
                                            className="
                                            text-sm
                                            text-slate-500
                                            "
                                        >

                                            {item.role}

                                        </p>


                                    </div>


                                </div>




                            </motion.article>


                        ))
                    }




                </div>








            </div>


        </section>


    )

}



export default Testimonial;