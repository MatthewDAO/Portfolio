import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustMarquee from "@/components/TrustMarquee";
import WorkGallery from "@/components/WorkGallery";
import Projects from "@/components/Projects";
import Results from "@/components/Results";
import Bio from "@/components/Bio";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <TrustMarquee />
        <WorkGallery />
        <Projects />
        <Results />
        <Bio />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
