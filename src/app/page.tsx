import Image from "next/image";
import NavBar from "./navbar/page";
import CardDisplay from "./component/CardDisplay";
export default function Home() {
  return (
    <div className="h-screen w-screen bg-stone-300">
      <NavBar />
      {/* CARD DISPLAY */}
      <section>
        
        <CardDisplay />
      </section>
    </div>
  );
}
