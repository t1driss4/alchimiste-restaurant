import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Chef from "@/components/Chef";         // <--- Import
import Menu from "@/components/Menu";
import Reservation from "@/components/Reservation"; // <--- Import
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-charcoal min-h-screen text-white selection:bg-gold selection:text-black overflow-x-hidden">
      <Navbar />
      
      <Hero />
      <About />
      <Chef />           {/* <--- Ajout */}
      <Menu />
      <Reservation />    {/* <--- Ajout */}
      
      <Footer />
    </main>
  );
}