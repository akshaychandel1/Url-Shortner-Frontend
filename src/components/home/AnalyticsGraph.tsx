import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";


const data = [

    {
        name:"Mon",
        clicks:400
    },

    {
        name:"Tue",
        clicks:700
    },

    {
        name:"Wed",
        clicks:500
    },

    {
        name:"Thu",
        clicks:1200
    },

    {
        name:"Fri",
        clicks:900
    },

    {
        name:"Sat",
        clicks:1600
    },

    {
        name:"Sun",
        clicks:2100
    }

];



const AnalyticsGraph = () => {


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



<div

className="
mb-5

flex

items-center

justify-between
"

>


<div>


<h3

className="
text-sm

font-semibold

text-slate-900
"

>

Clicks Analytics

</h3>


<p

className="
mt-1

text-xs

text-slate-500
"

>

Last 7 days

</p>


</div>





<span

className="
rounded-full

bg-blue-100

px-3

py-1

text-xs

font-medium

text-blue-600
"

>

+24%

</span>



</div>








<div

className="
h-[180px]

w-full
"

>


<ResponsiveContainer
width="100%"
height="100%"
>


<LineChart data={data}>


<XAxis

dataKey="name"

stroke="#94a3b8"

fontSize={12}

/>



<YAxis

stroke="#94a3b8"

fontSize={12}

/>




<Tooltip

contentStyle={{

background:"#ffffff",

border:"1px solid #e2e8f0",

borderRadius:"12px"

}}

/>





<Line

type="monotone"

dataKey="clicks"

stroke="#2563eb"

strokeWidth={3}

dot={false}

/>




</LineChart>



</ResponsiveContainer>


</div>





</div>

)

}


export default AnalyticsGraph;