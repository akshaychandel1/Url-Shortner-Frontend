import { useEffect, useState } from "react";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import StatsCard from "../../components/url/StatsCard";
import UrlCard from "../../components/url/UrlCard";


import {
  createShortUrl,
  getMyUrls
} from "../../services/url.service";



interface UrlData {

  _id: string;

  originalUrl: string;

  shortCode: string;

  clicks: number;

}




function Dashboard() {


  const [originalUrl, setOriginalUrl] = useState("");

  const [urls, setUrls] = useState<UrlData[]>([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");





  const fetchUrls = async () => {


    try {


      const data = await getMyUrls();


      setUrls(
        data.data || []
      );


    } catch (error) {

      console.log(error);

    }


  }





  useEffect(() => {


    fetchUrls();


  }, []);







  const handleCreate = async (
    e: React.FormEvent
  ) => {


    e.preventDefault();


    try {


      setLoading(true);

      setError("");



      await createShortUrl({

        originalUrl

      });



      setOriginalUrl("");



      fetchUrls();



    } catch (error: any) {


      setError(
        error?.response?.data?.message ||
        "Something went wrong"
      );



    }
    finally {


      setLoading(false);


    }



  };






  return (


    <main

      className="
min-h-screen
bg-white
px-4
py-10
"

    >


      <div

        className="
max-w-5xl
mx-auto
"

      >



        <h1

          className="
text-3xl
font-semibold
text-[#171717]
tracking-tight
"

        >

          Shortify Dashboard

        </h1>




        <p

          className="
mt-2
text-sm
text-gray-500
"

        >

          Manage your short links

        </p>








        {/* Stats */}


        <div

          className="
mt-8
grid
grid-cols-1
sm:grid-cols-3
gap-4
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
                (total, item) => total + item.clicks,
                0
              )
            }

          />



          <StatsCard

            title="Status"

            value="Active"

          />



        </div>










        {/* Create Section */}



        <section

          className="
mt-8
border
border-[#e6e6e6]
rounded-[12px]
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

            Create Short URL

          </h2>




          <form

            onSubmit={handleCreate}

            className="
mt-5
flex
flex-col
md:flex-row
gap-4
"

          >


            <Input

              type="url"

              placeholder="Paste your long URL"

              value={originalUrl}

              onChange={
                (e) => setOriginalUrl(e.target.value)
              }

            />



            <Button type="submit">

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
mt-3
text-sm
text-red-500
"

            >

              {error}

            </p>

          }



        </section>










        {/* URLs */}



        <section

          className="
mt-10
"

        >



          <h2

            className="
text-lg
font-medium
text-[#171717]
"

          >

            My URLs

          </h2>





          <div

            className="
mt-5
space-y-4
"

          >



            {

              urls.length === 0 ?


                (

                  <div

                    className="
border
border-[#e6e6e6]
rounded-[12px]
p-6
text-sm
text-gray-500
"

                  >

                    No URLs created yet

                  </div>

                )



                :

                urls.map((url) => (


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


  )


}



export default Dashboard;