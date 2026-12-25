import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import MobileHeader from "./components/MobileHeader";
import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import About from "./components/About";
import TechMarquee from "./components/TechMarquee";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import PdfViewerModal from "./components/PdfViewerModal";
import ImageLightboxModal from "./components/ImageLightboxModal";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [pdfModalData, setPdfModalData] = useState(null);
  const [imageLightboxData, setImageLightboxData] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "g" || e.key === "G") {
        const activeElement = document.activeElement;
        const isInput =
          activeElement &&
          (activeElement.tagName === "INPUT" ||
            activeElement.tagName === "TEXTAREA" ||
            activeElement.tagName === "SELECT" ||
            activeElement.isContentEditable);

        if (!isInput) {
          e.preventDefault();
          document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <MobileHeader />
      <BottomNav />

      <main>
        <Hero onOpenPdf={setPdfModalData} />
        <About />
        <TechMarquee />
        <Projects
          activeProject={activeProject}
          onOpen={setActiveProject}
        />
        <Skills />
        <Journey />
        <Certifications onOpenPdf={setPdfModalData} onOpenImage={setImageLightboxData} />
        <Contact />
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <PdfViewerModal
        pdfUrl={pdfModalData?.pdfUrl}
        title={pdfModalData?.title}
        downloadUrl={pdfModalData?.downloadUrl}
        onClose={() => setPdfModalData(null)}
      />

      <ImageLightboxModal
        images={imageLightboxData?.images}
        initialIndex={imageLightboxData?.initialIndex || 0}
        title={imageLightboxData?.title}
        isOpen={Boolean(imageLightboxData)}
        onClose={() => setImageLightboxData(null)}
      />

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </ThemeProvider>
  );
}
