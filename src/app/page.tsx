import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BeforeEvent from "@/components/BeforeEvent";
import TrackSelector from "@/components/TrackSelector";
import SetupGuide from "@/components/SetupGuide";
import Workflow from "@/components/Workflow";
import ProjectIdeas from "@/components/ProjectIdeas";
import Tips from "@/components/Tips";
import Schedule from "@/components/Schedule";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BeforeEvent />
        <TrackSelector />
        <SetupGuide />
        <Workflow />
        <ProjectIdeas />
        <Tips />
        <Schedule />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
