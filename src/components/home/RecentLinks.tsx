import React from "react";


const links = [

{
url:"product-launch",
clicks:"12.4K"
},

{
url:"summer-sale",
clicks:"8.9K"
},

{
url:"portfolio",
clicks:"5.2K"
}


];




const RecentLinks = () => {


return (


<div

className="
mt-6

rounded-3xl

border

border-slate-200

bg-white

p-5

shadow-sm
"

>



<h3

className="
mb-5

text-sm

font-semibold

text-slate-900
"

>

Recent Links

</h3>





<div

className="
space-y-3
"

>


{

links.map((item,index)=>(


<div

key={index}

className="
flex

items-center

justify-between

rounded-xl

border

border-slate-100

bg-slate-50

px-4

py-3

"

>



<div>


<p

className="
text-sm

font-medium

text-slate-700
"

>

linkify.io/{item.url}

</p>


<p

className="
mt-1

text-xs

text-slate-400
"

>

Short link

</p>


</div>





<div

className="
rounded-full

bg-blue-100

px-3

py-1

text-xs

font-semibold

text-blue-600
"

>

{item.clicks}


</div>





</div>


))


}



</div>





</div>


)

}


export default RecentLinks;