import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Monument } from "./components/Monument";
import { Battle } from "./components/Battle";
import { Commander } from "./components/Commander";
import { TankJourney } from "./components/TankJourney";
import { Visit } from "./components/Visit";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Monument />
        <Battle />
        <Commander />
        <TankJourney />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
