import { QRCodeSVG } from "qrcode.react";


interface Props {
    url: string;
    close: () => void;
}


function QRModal({
    url,
    close
}: Props) {


return (

<div
className="
fixed
inset-0
z-50
flex
items-center
justify-center
bg-black/20
px-4
"
>


<div
className="
w-full
max-w-sm
rounded-[12px]
border
border-[#e6e6e6]
bg-white
p-6
"
>


<h2
className="
text-lg
font-medium
text-[#171717]
"
>
Scan QR Code
</h2>



<div
className="
mt-6
flex
justify-center
"
>


<QRCodeSVG

value={url}

size={220}

/>


</div>




<p
className="
mt-4
break-all
text-center
text-sm
text-gray-500
"
>

{url}

</p>



<button

onClick={close}

className="
mt-6
h-10
w-full
rounded-[12px]
border
border-[#e6e6e6]
text-sm
hover:bg-gray-50
"

>

Close

</button>



</div>



</div>

)

}


export default QRModal;