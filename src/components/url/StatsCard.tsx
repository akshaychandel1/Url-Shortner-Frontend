interface Props {

    title:string;

    value:string | number;

}



function StatsCard({
    title,
    value
}:Props){


return (

<div

className="
border
border-[#e6e6e6]
rounded-[12px]
p-5
bg-white
"

>


<p

className="
text-[11px]
font-medium
text-gray-500
"

>

{title}

</p>



<h3

className="
mt-3
text-2xl
font-semibold
text-[#171717]
tracking-tight
"

>

{value}

</h3>



</div>

)

}


export default StatsCard;