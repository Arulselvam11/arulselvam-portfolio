
import Sidebar from "@/components/layout/Sidebar";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Certifications from "@/sections/Certifications";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";
import IntroAnimation from "@/components/ui/IntroAnimation";
import MotionSphere from "@/components/ui/MotionSphere";

export default function Home() {
  return (
    <>
      <Sidebar />

      <main className="min-h-screen px-6 pb-20 pt-28 md:ml-[280px] md:px-16 md:pt-20 lg:px-24">

<section
  id="home"
  className="flex min-h-[75vh] flex-col items-center justify-center gap-8 md:flex-row md:gap-4"
>
  <div className="flex-1">
    <p className="mb-5 text-sm tracking-[0.25em] text-muted uppercase">
      Welcome to my portfolio
    </p>

    <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
      Arul Selvam<span className="text-muted">.</span>
    </h1>

    <h2 className="mt-5 text-2xl font-medium text-muted sm:text-3xl">
      Software Developer
    </h2>

    <p className="mt-8 max-w-xl text-base leading-8 text-muted">
      I enjoy building practical digital experiences and exploring
      technologies that solve real-world problems.
    </p>

    <div className="mt-10 flex flex-wrap gap-4">
      <a
        href="#projects"
        style={{ backgroundColor: "#f1f3f5", color: "#0b0d10" }}
        className="rounded-md px-6 py-3 text-sm font-medium transition-opacity hover:opacity-80"
      >
        Explore my work
      </a>

      <a
        href="#contact"
        className="rounded-md border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
      >
        Get in touch
      </a>
    </div>
  </div>

  <div className="w-full flex-1">
    <MotionSphere />
  </div>
</section>

        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>
    </>
  );
}
