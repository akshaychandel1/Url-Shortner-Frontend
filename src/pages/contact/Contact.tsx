import React, { useState } from "react";
import { motion } from "framer-motion";

import {
    Mail,
    Sparkles,
    Send,
    Clock,
    ShieldCheck
} from "lucide-react";

import api from "../../services/api";


const Contact: React.FC = () => {


    const [formData,setFormData] = useState({

        name:"",
        email:"",
        message:""

    });


    const [loading,setLoading] = useState(false);

    const [status,setStatus] = useState("");





    const handleChange = (
        e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    )=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    }






    const handleSubmit = async(
        e:React.FormEvent
    )=>{


        e.preventDefault();


        try{


            setLoading(true);

            setStatus("");



            const res = await api.post(
                "/contact/send",
                formData
            );



            setStatus(
                res.data.message
            );



            setFormData({

                name:"",
                email:"",
                message:""

            });



        }
        catch(error:any){


            setStatus(

                error?.response?.data?.message ||
                "Something went wrong"

            );


        }
        finally{

            setLoading(false);

        }


    }







    return (

<section
id="contact"
className="
relative
overflow-hidden
bg-white
py-28
"
>





<div
className="
relative
mx-auto
max-w-[1400px]
px-6
lg:px-16
"
>



<div
className="
mb-20
text-center
"
>


<div
className="
mb-6
flex
items-center
justify-center
gap-2
text-xs
font-semibold
uppercase
tracking-[0.2em]
text-blue-600
"
>

<Sparkles size={16}/>

Contact Us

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

Let's create smarter

<span className="text-blue-600">
 connections.
</span>


</h2>



<p
className="
mx-auto
mt-6
max-w-2xl
text-base
leading-8
text-slate-500
"
>

Need help with Shortify?
Our team is here to answer your questions.

</p>


</div>









<div
className="
grid
gap-10
lg:grid-cols-[0.8fr_1.2fr]
"
>





{/* LEFT */}

<div
className="
space-y-6
"
>


<div
className="
rounded-3xl
border
border-slate-200
bg-white
p-8
shadow-sm
"
>

<Mail
size={34}
className="mb-6 text-blue-600"
/>


<h3
className="
text-xl
font-semibold
"
>

Contact Support

</h3>


<p className="mt-3 text-slate-500">
+91 9015454808
</p>


</div>





<div
className="
rounded-3xl
border
border-slate-200
bg-white
p-8
shadow-sm
"
>

<Clock
size={34}
className="mb-6 text-blue-600"
/>


<h3 className="text-xl font-semibold">
Fast Response
</h3>


<p className="mt-3 text-slate-500">
We usually respond within 24 hours.
</p>


</div>






<div
className="
rounded-3xl
border
border-slate-200
bg-white
p-8
shadow-sm
"
>

<ShieldCheck
size={34}
className="mb-6 text-blue-600"
/>


<h3 className="text-xl font-semibold">
Trusted Support
</h3>


<p className="mt-3 text-slate-500">
Your data is protected.
</p>


</div>



</div>









{/* FORM */}


<motion.form

onSubmit={handleSubmit}

className="
rounded-3xl
border
border-slate-200
bg-white
p-8
lg:p-10
shadow-sm
"

>


<div
className="
grid
gap-6
"
>




<input

name="name"

value={formData.name}

onChange={handleChange}

type="text"

placeholder="John Doe"

className="
w-full
rounded-xl
border
border-slate-200
px-5
py-4
outline-none
focus:border-blue-600
"

/>





<input

name="email"

value={formData.email}

onChange={handleChange}

type="email"

placeholder="john@example.com"

className="
w-full
rounded-xl
border
border-slate-200
px-5
py-4
outline-none
focus:border-blue-600
"

/>






<textarea


name="message"

value={formData.message}

onChange={handleChange}

rows={5}

placeholder="Tell us how we can help..."

className="
w-full
resize-none
rounded-xl
border
border-slate-200
px-5
py-4
outline-none
focus:border-blue-600
"

/>





<button

disabled={loading}

type="submit"

className="
flex
items-center
justify-center
gap-2
rounded-xl
bg-blue-600
px-6
py-3
font-semibold
text-white
hover:bg-blue-700
transition
disabled:opacity-50
"

>


{
loading
?
"Sending..."
:
"Send Message"
}


<Send size={18}/>


</button>



{
status &&

<p
className="
text-sm
text-center
text-blue-600
"
>

{status}

</p>

}



</div>



</motion.form>





</div>


</div>


</section>

    )

}


export default Contact;