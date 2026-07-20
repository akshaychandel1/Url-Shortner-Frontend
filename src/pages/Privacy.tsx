import React from "react";

const Privacy:React.FC = () => {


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

                    Privacy Policy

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

                    Your privacy matters to us.

                </h1>






                <p
                className="
                mt-6
                leading-8
                text-slate-600
                "
                >

                    At Shortify, we respect your privacy and are committed
                    to protecting your personal information.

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

                            Information We Collect

                        </h2>


                        <p
                        className="
                        mt-3
                        leading-7
                        text-slate-600
                        "
                        >

                            We may collect account information, links created,
                            analytics data and usage information to improve
                            our services.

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

                            How We Use Information

                        </h2>


                        <p
                        className="
                        mt-3
                        leading-7
                        text-slate-600
                        "
                        >

                            Your information helps us provide better analytics,
                            security and overall product experience.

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

                            Data Security

                        </h2>


                        <p
                        className="
                        mt-3
                        leading-7
                        text-slate-600
                        "
                        >

                            We use modern security practices to keep your
                            information safe.

                        </p>

                    </div>



                </div>



            </div>


        </section>

    )

}


export default Privacy;