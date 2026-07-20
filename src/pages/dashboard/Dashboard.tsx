import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import StatsCard from "../../components/url/StatsCard";
import UrlCard from "../../components/url/UrlCard";

import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/home/Hero";
import Testimonial from "../../components/layout/Testimonial";
import Contact from "../../pages/contact/Contact";
import Footer from "../../components/layout/Footer";

import {
  createShortUrl,
  getMyUrls
} from "../../services/url.service";



interface UrlData {

  _id:string;

  originalUrl:string;

  shortCode:string;

  clicks:number;

}




function Dashboard(){


const navigate = useNavigate();


const token = localStorage.getItem("token");



const [originalUrl,setOriginalUrl] = useState("");

const [urls,setUrls] = useState<UrlData[]>([]);

const [loading,setLoading] = useState(false);

const [error,setError] = useState("");





const fetchUrls = async()=>{


try{


const data = await getMyUrls();


setUrls(
data.data || []
);


}
catch(error){

console.log(error);

}


};





useEffect(()=>{


if(token){

fetchUrls();

}


},[token]);








const handleCreate = async(
e:React.FormEvent
)=>{


e.preventDefault();



// LOGIN CHECK

if(!token){

navigate("/login");

return;

}





try{


setLoading(true);

setError("");



await createShortUrl({

originalUrl

});



setOriginalUrl("");



fetchUrls();



}
catch(error:any){


setError(

error?.response?.data?.message ||

"Something went wrong"

);


}
finally{


setLoading(false);


}



};







return (

<>


<Navbar />

<Hero />



<main

id="dashboard"

className="
bg-gradient-to-b
from-white
via-slate-50
to-white
px-5
py-16
"

>


<div

className="
max-w-6xl
mx-auto
"



>



{/* HEADER */}


<div

className="
mb-10
"

>


<span

className="
inline-flex
rounded-full
bg-blue-50
px-4
py-1
text-xs
font-semibold
uppercase
tracking-wider
text-blue-600
"

>

Dashboard

</span>



<h1

className="
mt-4
text-4xl
font-bold
tracking-tight
text-slate-950
md:text-5xl
"

>

Shortify Dashboard

</h1>




<p

className="
mt-3
text-gray-500
"

>

Manage your short links, track clicks and create powerful URLs.

</p>


</div>







{/* STATS */}


<div

className="
grid
grid-cols-1
gap-5
sm:grid-cols-3
"

>


<StatsCard

title="Total Links"

value={urls.length}

/>



<StatsCard

title="Total Clicks"

value={
urls.reduce(
(total,item)=> total + item.clicks,
0
)
}

/>



<StatsCard

title="Status"

value="Active"

/>



</div>









{/* CREATE */}


<section

className="
mt-10
rounded-3xl
border
border-slate-200
bg-white
p-8
shadow-sm
transition
hover:shadow-md
"

>


<h2

className="
text-2xl
font-semibold
text-slate-900
"

>

Create Short URL

</h2>



<p

className="
mt-2
text-sm
text-gray-500
"

>

Paste your long URL and generate instantly.

</p>






<form

onSubmit={handleCreate}

className="
mt-6
grid
grid-cols-1
gap-4
md:grid-cols-[1fr_180px]
"

>


<Input

type="url"

placeholder="Paste your long URL"

value={originalUrl}

onChange={
(e)=>setOriginalUrl(e.target.value)
}

/>



<Button

type="submit"

>


{

loading

?

"Generating..."

:

"Generate"

}



</Button>



</form>







{

error &&


<p

className="
mt-4
rounded-xl
bg-red-50
px-4
py-3
text-sm
text-red-600
"

>

{error}

</p>


}



</section>









{/* URL LIST */}


<section

className="
mt-12
"

>


<div

className="
flex
items-center
justify-between
"

>


<h2

className="
text-2xl
font-semibold
text-slate-900
"

>

My URLs

</h2>



<span

className="
rounded-full
bg-slate-100
px-3
py-1
text-xs
text-gray-500
"

>

{urls.length} Links

</span>


</div>






<div

className="
mt-6
space-y-5
"

>


{


urls.length === 0 ?


(

<div

className="
rounded-2xl
border
border-dashed
border-slate-300
bg-white
p-10
text-center
text-sm
text-gray-500
"

>

No URLs created yet

</div>


)


:


urls.map((url)=>(


<UrlCard

key={url._id}

id={url._id}

originalUrl={url.originalUrl}

shortCode={url.shortCode}

clicks={url.clicks}

/>


))


}



</div>



</section>







</div>



</main>





<Testimonial />

<Contact />

<Footer />


</>

)


}



export default Dashboard;