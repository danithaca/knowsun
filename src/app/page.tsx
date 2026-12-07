import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Mikipage from "@/components/sections/Mikipage";
import Nav from "@/components/sections/Nav";
import WhatsNext from "@/components/sections/WhatsNext";
import Team from "@/components/sections/Team";
import WorkWithUs from "@/components/sections/WorkWithUs";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Mikipage />
        <WhatsNext />
        <Team />
        <WorkWithUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
