import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectArchive from "@/components/ProjectArchive";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Chatbot from "@/components/Chatbot";
import Contact from "@/components/Contact";
import FloatingChatbot from "@/components/FloatingChatbot";

interface HomeProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Home({ isDark, toggleTheme }: HomeProps) {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        onOpenChat={() => setChatOpen(true)}
      />
      <Hero />
      <TechMarquee />
      <About />
      <Experience />
      <FeaturedProjects />
      <ProjectArchive />
      <Achievements />
      <Education />
      <Chatbot />
      <Contact />

      {/* Floating AI assistant — triggered from navbar */}
      <FloatingChatbot open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}
