import React from "react";
import { motion } from "framer-motion";


const AnalyticsCard = () => {


return (

<motion.div


initial={{
opacity:0,
scale:0.8,
y:30
}}


animate={{
opacity:1,
scale:1,
y:0
}}


transition={{
duration:0.6,
delay:0.7
}}


whileHover={{
y:-5
}}



className="

absolute

-bottom-10

-left-12


w-56


rounded-3xl


border

border-slate-200


bg-white/90


p-5


shadow-[0_25px_60px_rgba(15,23,42,0.15)]


backdrop-blur-xl

"

>



<p
className="
text-xs
text-slate-500
"
>

Growth Today

</p>





<h2
className="
mt-2

text-3xl

font-bold

text-blue-600
"
>

+38.5%

</h2>






<div
className="
mt-5

flex

items-end

gap-2
"
>


<span
className="
h-5
w-2
rounded-full
bg-blue-200
"
/>


<span
className="
h-8
w-2
rounded-full
bg-blue-300
"
/>


<span
className="
h-12
w-2
rounded-full
bg-blue-400
"
/>


<span
className="
h-9
w-2
rounded-full
bg-blue-500
"
/>


<span
className="
h-14
w-2
rounded-full
bg-blue-600
"
/>



</div>





<p
className="
mt-4

text-xs

text-slate-400
"
>

Weekly visitors growth

</p>





</motion.div>


)

}


export default AnalyticsCard;