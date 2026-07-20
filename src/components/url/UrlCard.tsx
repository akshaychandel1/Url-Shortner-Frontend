import { useState } from "react";

import QRModal from "./QRModal";


interface Props {

    id:string;
    originalUrl:string;
    shortCode:string;
    clicks:number;

}



function UrlCard({
    originalUrl,
    shortCode,
    clicks
}:Props){


const [showQR,setShowQR] = useState(false);



const shortUrl =
`http://localhost:5500/api/url/${shortCode}`;



const copyUrl = ()=>{

    navigator.clipboard.writeText(shortUrl);

};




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


<div>


<p
className="
text-[11px]
font-medium
text-gray-500
"
>
Original URL
</p>


<p
className="
mt-2
text-sm
text-[#171717]
break-all
"
>
{originalUrl}
</p>


</div>




<div
className="
mt-5
flex
flex-col
gap-3
sm:flex-row
sm:items-center
sm:justify-between
"
>


<a

href={shortUrl}

target="_blank"

className="
text-blue-600
text-sm
"
>

{shortCode}

</a>



<div
className="
flex
gap-2
"
>


<button

onClick={copyUrl}

className="
border
border-[#e6e6e6]
rounded-[12px]
px-3
py-2
text-sm
hover:bg-gray-50
"
>

Copy

</button>



<button

onClick={()=>setShowQR(true)}

className="
border
border-[#e6e6e6]
rounded-[12px]
px-3
py-2
text-sm
hover:bg-gray-50
"

>

QR

</button>



</div>



</div>





<div

className="
mt-4
text-[11px]
text-gray-500
"

>

Clicks : {clicks}

</div>





{
showQR && (

<QRModal

url={shortUrl}

close={()=>setShowQR(false)}

/>

)

}



</div>


)


}


export default UrlCard;