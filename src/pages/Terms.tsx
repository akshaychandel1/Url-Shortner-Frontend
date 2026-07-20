import React from "react";


const Terms:React.FC = () => {


    return (

        <section
        className="
        min-h-screen
        bg-white
        py-24
        "
        >

            <div
            className="
            mx-auto
            max-w-4xl
            px-6
            "
            >


                <span
                className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-blue-600
                "
                >

                    Terms & Conditions

                </span>





                <h1
                className="
                mt-5
                text-5xl
                font-bold
                tracking-tight
                text-slate-950
                "
                >

                    Simple rules for using Shortify.

                </h1>





                <p
                className="
                mt-6
                leading-8
                text-slate-600
                "
                >

                    By using Shortify, you agree to follow these terms
                    and use our platform responsibly.

                </p>






                <div
                className="
                mt-12
                space-y-8
                "
                >



                    <div>

                        <h2
                        className="
                        text-2xl
                        font-semibold
                        text-slate-950
                        "
                        >

                            Account Usage

                        </h2>


                        <p
                        className="
                        mt-3
                        leading-7
                        text-slate-600
                        "
                        >

                            Users are responsible for maintaining their
                            account security and login information.

                        </p>


                    </div>







                    <div>

                        <h2
                        className="
                        text-2xl
                        font-semibold
                        text-slate-950
                        "
                        >

                            Acceptable Use

                        </h2>


                        <p
                        className="
                        mt-3
                        leading-7
                        text-slate-600
                        "
                        >

                            Shortify should not be used for illegal,
                            harmful or misleading activities.

                        </p>


                    </div>








                    <div>

                        <h2
                        className="
                        text-2xl
                        font-semibold
                        text-slate-950
                        "
                        >

                            Service Changes

                        </h2>


                        <p
                        className="
                        mt-3
                        leading-7
                        text-slate-600
                        "
                        >

                            We may update features or improve the platform
                            to provide better services.

                        </p>


                    </div>



                </div>



            </div>


        </section>

    )

}


export default Terms;