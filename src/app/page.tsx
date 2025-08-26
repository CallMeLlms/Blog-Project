import Image from "next/image";
import NavBar from "./navbar/page";
import CardDisplay from "./component/CardDisplay";
export default function Home() {
  return (
    <div className="h-screen w-screen bg-[rgb(0,0,0)]"

    
    >
      {/*  transform -translate-x-1/2 -translate-y-1/2 */}
      <div className="absolute left-1/2 top-4 transform -translate-x-1/2 z-50 w-4xl">
        <NavBar />
      </div>
      {/* CARD DISPLAY */}
      
      {/* Do we need to create  */}
      <section className="Hero relative">
        <div className="flex justify-start items-end h-screen p-20">
          <div className="h-[350px] w-auto"> 
           <h1 className=" text-6xl text-[rgb(246,241,241)]">Welcome to Bloggyman</h1>
          </div>
        {/* <CardDisplay /> */}
        </div>
      </section>
{/*       
      <section className="Idk h-screen">

      </section> */}

    </div>
  );
}
