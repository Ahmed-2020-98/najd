import { Header } from "@/components/header";
import { About } from "@/components/sections/about";
import { Clients } from "@/components/sections/clients";
import { Contact, Footer } from "@/components/sections/contact";
import { Equipment } from "@/components/sections/equipment";
import { Hero } from "@/components/sections/hero";
import { Pipeline } from "@/components/sections/pipeline";
import { Robotics } from "@/components/sections/robotics";
import { Services } from "@/components/sections/services";
import { Surveying } from "@/components/sections/surveying";
import { TankCleaning } from "@/components/sections/tank-cleaning";
import { TankInspection } from "@/components/sections/tank-inspection";
import { Values } from "@/components/sections/values";
import { Why } from "@/components/sections/why";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Values />
        <Services />
        <Robotics />
        <TankInspection />
        <Pipeline />
        <TankCleaning />
        <Equipment />
        <Surveying />
        <Why />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
