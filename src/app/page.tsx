import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] selection:bg-white/30 text-white">
      {/* Scroll sequence section (500vh) */}
      <ScrollyCanvas />

      {/* About Section (Education, Skills, CP) */}
      <About />

      {/* Projects Grid */}
      <Projects />

      {/* Comprehensive dynamic footer */}
      <Footer />
    </main>
  );
}
