import React from "react";
import { motion } from "framer-motion";
import HeroDashboard from "./HeroDashboard";
import { ArrowUpRight } from "lucide-react";


const Hero = () => {


    return (

        <section
         id="hero"
            className="
            relative
            overflow-hidden
            bg-white
            text-slate-950
            antialiased
            "
        >


            {/* Background Glow */}

            <div
                className="
                pointer-events-none
                absolute
                left-1/2
                top-0
                h-[500px]
                w-[500px]
                -translate-x-1/2
                rounded-full
                bg-blue-500/10
                blur-[120px]
                "
            />




            <div
                className="
                grid
                gap-12

                lg:grid-cols-[0.88fr_1.12fr]

                lg:pb-32
                lg:pt-24

                pt-16
                pr-6
                pb-24
                pl-6

                md:px-12

                gap-x-12
                gap-y-12

                items-center
                "
            >





                {/* LEFT CONTENT */}


                <motion.div

                    initial={{
                        opacity:0,
                        x:-40
                    }}

                    animate={{
                        opacity:1,
                        x:0
                    }}

                    transition={{
                        duration:0.8
                    }}

                >




                    {/* Badge */}


                    <div
                        className="
                        inline-flex
                        items-center
                        gap-2

                        rounded-full

                        border
                        border-slate-200

                        bg-slate-50

                        px-4
                        py-2

                        text-sm

                        text-slate-600
                        "
                    >


                        <span
                            className="
                            h-2
                            w-2
                            rounded-full
                            bg-blue-500
                            "
                        />


                        AI Powered URL Shortener


                    </div>








                    {/* Heading */}


                    <h1
                        className="
                        mt-8

                        max-w-4xl

                        text-5xl

                        font-bold

                        leading-[1.05]

                        tracking-tight

                        sm:text-6xl

                        lg:text-7xl
                        "
                    >


                        Create


                        <span
                            className="
                            bg-gradient-to-r

                            from-[#2f6bff]

                            via-[#2454f4]

                            to-[#1237d8]

                            bg-clip-text

                            text-transparent
                            "
                        >

                            {" "}
                            Smart Links

                        </span>


                        <br/>


                        That Convert


                    </h1>









                    {/* Description */}


                    <p
                        className="
                        mt-8

                        max-w-xl

                        text-lg

                        leading-8

                        text-slate-600
                        "
                    >

                        Shorten URLs, generate QR codes,
                        track clicks and analyze your audience
                        with powerful real-time analytics.

                    </p>









                    {/* Buttons */}


                    <div
                        className="
                        mt-10

                        flex

                        flex-col

                        gap-4

                        sm:flex-row
                        "
                    >





                        {/* PRIMARY BUTTON */}


                        <a
                            href="#"

                            className="
                            group

                            inline-flex

                            items-center

                            justify-center

                            overflow-hidden


                            text-[16px]

                            font-semibold

                            tracking-[-0.02em]


                            text-white


                            transition-all

                            duration-300


                            hover:-translate-y-0.5


                            hover:shadow-[0_22px_48px_rgba(37,84,244,0.36),inset_0_1px_0_rgba(255,255,255,0.38)]


                            focus-visible:outline-none


                            focus-visible:ring-4

                            focus-visible:ring-blue-500/25


                            active:translate-y-0

                            active:scale-[0.99]


                            bg-gradient-to-br

                            from-[#2f6bff]

                            via-[#2454f4]

                            to-[#1237d8]


                            w-full

                            sm:w-auto


                            h-14


                            rounded-[18px]


                            pr-3

                            pl-7


                            relative


                            shadow-[0_18px_38px_rgba(37,84,244,0.28),inset_0_1px_0_rgba(255,255,255,0.32)]
                            "
                        >



                            <span
                                className="
                                pointer-events-none

                                absolute

                                inset-x-0

                                top-0

                                h-1/2

                                bg-gradient-to-b

                                from-white/24

                                to-transparent

                                opacity-80
                                "
                            />



                            <span
                                className="
                                pointer-events-none

                                absolute

                                -right-12

                                -top-20

                                h-36

                                w-36

                                rounded-full

                                bg-white/20

                                blur-2xl

                                transition-transform

                                duration-500

                                group-hover:translate-x-3

                                group-hover:translate-y-3
                                "
                            />





                            <span
                                className="
                                relative
                                z-10
                                whitespace-nowrap
                                "
                            >

                                Get Started

                            </span>





                           <span
    className="
    relative
    z-10

    ml-4

    inline-flex

    h-11

    w-11

    shrink-0

    items-center

    justify-center


    rounded-[14px]

    border

    border-white/15


    bg-white/15


    text-white


    backdrop-blur-md


    transition-all


    duration-300


    group-hover:bg-white/25

    group-hover:translate-x-0.5
    "
>


    <ArrowUpRight

        size={20}

        strokeWidth={2}

        className="
        transition-transform
        duration-300
        group-hover:translate-x-0.5
        group-hover:-translate-y-0.5
        "

    />


</span>


                        </a>








                        {/* SECONDARY BUTTON */}


                        <button
                            className="
                            h-14

                            rounded-[18px]

                            border

                            border-slate-200

                            bg-white

                            px-8

                            font-semibold

                            text-slate-900

                            transition

                            hover:bg-slate-50

                            "
                        >

                            View Dashboard


                        </button>



                    </div>









                    {/* TRUST */}


                   {/* TRUST */}

<div
    className="
    mt-12
    flex
    items-center
    gap-4
    "
>


    <div
        className="
        flex
        -space-x-3
        "
    >


        <img
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
            alt="Maya Chen"
            className="
            h-10
            w-10
            rounded-full
            border-2
            border-white
            object-cover
            shadow-sm
            "
        />


        <img
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&h=96&q=80"
            alt="Arjun Patel"
            className="
            h-10
            w-10
            rounded-full
            border-2
            border-white
            object-cover
            shadow-sm
            "
        />


        <img
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg"
            alt="Elena Rodriguez"
            className="
            h-10
            w-10
            rounded-full
            border-2
            border-white
            object-cover
            shadow-sm
            "
        />


    </div>





    <div>

        <p
            className="
            text-sm
            font-medium
            text-slate-700
            "
        >

            Trusted by 10,000+ creators

        </p>


        <div
            className="
            mt-1
            flex
            items-center
            gap-1
            text-xs
            text-slate-500
            "
        >

            <span className="text-yellow-400">
                ★★★★★
            </span>

            <span>
                4.9/5 rating
            </span>

        </div>


    </div>



</div>



                </motion.div>









                {/* RIGHT SIDE */}


                <motion.div

                    className="
                    relative
                    "

                    initial={{
                        opacity:0,
                        scale:0.9,
                        y:30
                    }}

                    animate={{
                        opacity:1,
                        scale:1,
                        y:0
                    }}

                    transition={{
                        duration:1
                    }}

                >


                    <HeroDashboard />


                </motion.div>




            </div>


        </section>


    )

}


export default Hero;