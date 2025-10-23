import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Info from "@/components/Info";
import Realtor from "@/components/Realtor";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="">
      <Hero />
      <Info />
      <Realtor />
      <Services />
      <Contacts />
      <Footer />
    </main>
  );
}
