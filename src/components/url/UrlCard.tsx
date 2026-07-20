

import { useState } from "react";
import QRModal from "./QRModal";
import {
Copy,
QrCode,
MousePointerClick
} from "lucide-react";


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


const [showQR,setShowQR]=useState(false);



const shortUrl =
`https://url-shortner-backend-l16m.onrender.com/api/url/${shortCode}`;




const copyUrl=()=>{

navigator.clipboard.writeText(shortUrl);

};




return (

<div

className="
group
rounded-2xl
border
border-slate-200
bg-white
p-6
shadow-sm
transition
hover:shadow-xl
"

>


<div

className="
flex
items-start
justify-between
gap-4
"

>


<div className="flex-1">


<p

className="
text-xs
font-semibold
uppercase
tracking-wider
text-slate-400
"

>

Original URL

</p>



<p

className="
mt-2
break-all
text-sm
text-slate-700
"

>

{originalUrl}

</p>


</div>



<div

className="
flex
items-center
gap-2
rounded-full
bg-blue-50
px-3
py-2
text-blue-600
"

>

<MousePointerClick size={15}/>

<span className="text-sm font-semibold">

{clicks}

</span>


</div>


</div>







<div

className="
mt-6
flex
flex-col
gap-4
sm:flex-row
sm:items-center
sm:justify-between
"

>



<a

href={shortUrl}

target="_blank"

className="
font-semibold
text-blue-600
hover:underline
"

>

shortify/{shortCode}

</a>




<div

className="
flex
gap-3
"

>


<button

onClick={copyUrl}

className="
flex
items-center
gap-2
rounded-xl
border
border-slate-200
px-4
py-2
text-sm
font-medium
transition
hover:bg-slate-50
"

>

<Copy size={15}/>

Copy

</button>




<button

onClick={()=>setShowQR(true)}

className="
flex
items-center
gap-2
rounded-xl
bg-blue-600
px-4
py-2
text-sm
font-medium
text-white
transition
hover:bg-blue-700
"

>

<QrCode size={15}/>

QR

</button>



</div>



</div>





{
showQR &&

<QRModal

url={shortUrl}

close={()=>setShowQR(false)}

/>

}



</div>

)


}



export default UrlCard;