// interface Props {

//     title:string;

//     value:string | number;

// }



// function StatsCard({
//     title,
//     value
// }:Props){


// return (

// <div

// className="
// border
// border-[#e6e6e6]
// rounded-[12px]
// p-5
// bg-white
// "

// >


// <p

// className="
// text-[11px]
// font-medium
// text-gray-500
// "

// >

// {title}

// </p>



// <h3

// className="
// mt-3
// text-2xl
// font-semibold
// text-[#171717]
// tracking-tight
// "

// >

// {value}

// </h3>



// </div>

// )

// }


// export default StatsCard;
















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
group
relative
overflow-hidden
rounded-2xl
border
border-slate-200
bg-white
p-6
shadow-sm
transition
hover:-translate-y-1
hover:shadow-xl
"

>


<div

className="
absolute
right-0
top-0
h-24
w-24
rounded-full
bg-blue-100
blur-3xl
opacity-40
"

></div>




<p

className="
relative
text-xs
font-semibold
uppercase
tracking-widest
text-slate-500
"

>

{title}

</p>



<h3

className="
relative
mt-4
text-4xl
font-bold
tracking-tight
text-slate-900
"

>

{value}

</h3>



<div

className="
mt-5
h-1
w-12
rounded-full
bg-blue-600
"

></div>



</div>

)

}


export default StatsCard;