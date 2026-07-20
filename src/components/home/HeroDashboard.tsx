import React from "react";
import { motion } from "framer-motion";

import {
    MousePointerClick,
    Users,
    TrendingUp,
    Link
} from "lucide-react";



const HeroDashboard = () => {


return (

<div
className="
relative
mx-auto
w-full
max-w-[430px]
"
>



{/* MAIN DASHBOARD */}


<motion.div

animate={{
y:[0,-8,0]
}}

transition={{
duration:5,
repeat:Infinity,
ease:"easeInOut"
}}

className="
relative
z-10

rounded-[26px]

border

border-slate-200

bg-white

p-4

shadow-[0_25px_70px_rgba(15,23,42,0.15)]

"

>




{/* HEADER */}


<div
className="
mb-4
flex
items-center
justify-between
"
>


<div className="flex gap-1.5">

<span className="h-2.5 w-2.5 rounded-full bg-red-400"/>
<span className="h-2.5 w-2.5 rounded-full bg-yellow-400"/>
<span className="h-2.5 w-2.5 rounded-full bg-green-400"/>

</div>



<div
className="
rounded-full
bg-slate-100
px-3
py-1
text-[10px]
text-slate-500
"
>

app.shortify.io

</div>



</div>









{/* CREATE LINK */}



<div
className="
rounded-2xl
border
border-slate-200
bg-slate-50
p-3
"
>


<div
className="
flex
items-center
justify-between
"
>

<p className="
text-xs
font-medium
text-slate-500
">

Create Link

</p>



<span
className="
rounded-full
bg-green-100
px-2
py-1
text-[10px]
text-green-600
"
>

Live

</span>


</div>





<div
className="
mt-3

flex

items-center

gap-2

rounded-xl

border

border-slate-200

bg-white

px-3

py-2

text-xs

text-slate-500
"
>


<div
className="
flex
h-6
w-6
items-center
justify-center
rounded-lg
bg-blue-100
text-blue-600
"
>

<Link size={13}/>

</div>


<span className="truncate">

website.com/product

</span>


</div>







<div
className="
mt-3
rounded-xl
border
border-blue-100
bg-blue-50
p-3
"
>

<p className="
text-[10px]
text-slate-400
">

Short URL

</p>


<p
className="
mt-1
text-sm
font-semibold
text-blue-600
"
>

short.io/a82Kx

</p>


</div>


</div>











{/* STATS */}



<div
className="
mt-4
grid
grid-cols-3
gap-2
"
>


{


[
{
title:"Clicks",
value:"24K",
icon:<MousePointerClick size={13}/>,
bg:"bg-blue-100",
color:"text-blue-600"
},


{
title:"Users",
value:"12K",
icon:<Users size={13}/>,
bg:"bg-purple-100",
color:"text-purple-600"
},


{
title:"CTR",
value:"84%",
icon:<TrendingUp size={13}/>,
bg:"bg-green-100",
color:"text-green-600"
}


].map((item,index)=>(



<div

key={index}

className="
rounded-xl
border
border-slate-200
bg-white
p-3
"

>


{/* ICON + TITLE SAME LINE */}


<div
className="
flex
items-center
gap-2
"
>


<div

className={`
flex
h-6
w-6
items-center
justify-center
rounded-lg
${item.bg}
${item.color}
`}

>

{item.icon}

</div>



<p
className="
text-[10px]
text-slate-400
"
>

{item.title}

</p>



</div>





<p
className="
mt-2
text-sm
font-bold
text-slate-900
"
>

{item.value}

</p>



</div>


))


}



</div>











{/* ANALYTICS */}


<div
className="
mt-4
rounded-xl
border
border-slate-200
bg-white
p-3
"
>


<div className="
flex
items-center
justify-between
">

<p
className="
text-xs
font-semibold
text-slate-700
"
>

Analytics

</p>


<span
className="
text-[10px]
text-blue-600
"
>

+24%

</span>


</div>




<div
className="
mt-3
flex
h-16
items-end
gap-2
"
>


{

[20,35,25,50,40,60].map((h,i)=>(


<span

key={i}

style={{
height:`${h}px`
}}

className="
w-3
rounded-full
bg-gradient-to-t
from-blue-600
to-blue-300
"

/>


))

}



</div>


</div>




</motion.div>









{/* QR CARD */}


<motion.div

whileHover={{
y:-5
}}

className="
absolute
-right-8
top-10
z-20
w-32
rounded-2xl
border
border-slate-200
bg-white
p-3
shadow-xl
"
>


<div
className="
flex
h-20
items-center
justify-center
rounded-xl
bg-slate-100
text-4xl
"
>

▦

</div>


<p
className="
mt-2
text-center
text-[10px]
font-semibold
text-slate-700
"
>

QR Ready

</p>


</motion.div>









{/* GROWTH CARD */}


<motion.div

whileHover={{
scale:1.05
}}

className="
absolute
-bottom-8
-right-8
z-20
w-36
rounded-2xl
border
border-slate-200
bg-white
p-3
shadow-xl
"

>


<div
className="
flex
items-center
justify-between
"
>


<div>

<p
className="
text-[10px]
text-slate-400
"
>

Growth

</p>


<h3
className="
mt-1
text-xl
font-bold
text-blue-600
"
>

+38%

</h3>


</div>



<div
className="
flex
h-8
w-8
items-center
justify-center
rounded-xl
bg-blue-100
text-blue-600
"
>

<TrendingUp size={16}/>

</div>


</div>




<div
className="
mt-2
flex
items-end
gap-1
"
>

<span className="h-3 w-1.5 rounded bg-blue-300"/>
<span className="h-5 w-1.5 rounded bg-blue-400"/>
<span className="h-8 w-1.5 rounded bg-blue-600"/>


</div>


</motion.div>





</div>

)

}


export default HeroDashboard;