import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { TechGalaxy } from "@/components/tech/TechGalaxy";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { Experience } from "@/components/experience/Experience";
import { Achievements } from "@/components/achievements/Achievements";
import { GithubShowcase } from "@/components/github/GithubShowcase";
import { Contact } from "@/components/contact/Contact";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { AtmosphereBackground } from "@/components/effects/AtmosphereBackground";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <AtmosphereBackground />
      <main className="relative min-h-screen">
        <Hero />
        <ProjectsShowcase />
        <About />
        <TechGalaxy />
        <Experience />
        <Achievements />
        <GithubShowcase />
        <Contact />
        <SiteFooter />
      </main>
    </>
  );
}
