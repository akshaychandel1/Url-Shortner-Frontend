import React from "react";
import { motion } from "framer-motion";


const FloatingQR = () => {


    const qrBlocks = [
        1,1,0,1,0,1,
        1,0,1,0,1,0,
        1,1,1,0,1,1,
        0,1,0,1,0,1,
        1,0,1,1,1,0,
        1,1,0,1,0,1
    ];


    return (

        <motion.div

            initial={{
                opacity:0,
                scale:0.8,
                x:30
            }}

            animate={{
                opacity:1,
                scale:1,
                x:0
            }}

            transition={{
                duration:0.6,
                delay:0.5
            }}


            whileHover={{
                y:-5
            }}


            className="
            absolute
            -right-12
            top-20

            w-40

            rounded-3xl

            border

            border-slate-200

            bg-white/95

            p-4

            shadow-[0_25px_60px_rgba(15,23,42,0.15)]

            backdrop-blur-xl
            "

        >



            {/* QR BOX */}


            <div
                className="
                flex
                h-28
                items-center
                justify-center

                rounded-2xl

                bg-slate-50

                border

                border-slate-200
                "
            >


                <div
                    className="
                    grid
                    grid-cols-6
                    gap-[3px]

                    rounded-lg

                    bg-white

                    p-2

                    shadow-sm
                    "
                >


                {
                    qrBlocks.map((block,index)=>(


                        <span

                        key={index}

                        className={`
                        h-3
                        w-3
                        rounded-[2px]

                        ${
                            block
                            ?
                            "bg-slate-900"
                            :
                            "bg-white"
                        }

                        `}

                        />


                    ))
                }


                </div>


            </div>








            <div
                className="
                mt-3
                "
            >



                <p
                    className="
                    text-center

                    text-[11px]

                    text-slate-500
                    "
                >

                    QR Generated

                </p>





                <p
                    className="
                    mt-1

                    text-center

                    text-sm

                    font-semibold

                    text-slate-900
                    "
                >

                    Scan Anywhere

                </p>



            </div>




        </motion.div>

    )

}


export default FloatingQR;