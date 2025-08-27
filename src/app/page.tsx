import Image from "next/image";
import NavBar from "./navbar/page";
import CardDisplay from "./component/CardDisplay";
export default function Home() {



  return (
    <div className="h-screen w-screen bg-gradient-to-bl from-gray-50 to-slate-600 relative">
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
            radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
          `,
          backgroundSize: '40px 40px, 40px 40px, 40px 40px, 40px 40px',
        }}
      />

      <div className="absolute left-1/2 top-4 transform -translate-x-1/2 z-50 w-full max-w-4xl px-4">
        <NavBar />
      </div>
      {/* CARD DISPLAY */}
      {/* Do we need to create  */}

      <section className="Hero relative">
        <div className="flex justify-start items-end h-screen p-6
        lg:p-16
        ">
          <div className="h-auto w-auto mb-15">
            <h1 className=" font-roboto font-thin text-white            
            lg:text-[120px] md:text-[60px] text-[30px]
            ">Welcome to BloggyAI</h1>
            <p className="lg:text-4xl font-roboto font-thin text-white
            text-[18px] md:text-2xl
            ">Generate random blogs using AI</p>
          </div>
          {/* <CardDisplay /> */}
        </div>
      </section>
    </div>
  );
}





