
const projects = [
  {
    title: "Love Link Generator",
    description:
      "A fun and customizable web application that creates personalized love links to surprise loved ones. Features an animated interface and responsive design.",
    technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    demo: "https://love-link-generator.onrender.com/",
    github: "https://github.com/Arulselvam11/love-link-generator",
    status: "Live",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "My personal developer portfolio, designed to showcase my experience, technical skills and projects through a responsive interface with interactive 3D particle animations.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"],
    demo: "https://arulselvam-portfolio.vercel.app/",
    github: "https://github.com/Arulselvam11/arulselvam-portfolio",
    status: "Live",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
        What I&apos;ve built
      </p>

      <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        Featured Projects<span className="text-muted">.</span>
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-surface-hover"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-muted">
                {project.status}
              </span>
              <span className="text-muted">↗</span>
            </div>

            <h3 className="text-xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-4 flex-1 text-sm leading-7 text-muted">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-muted"
                >
                  Live Demo ↗
                </a>
              )}

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-muted"
              >
                Source Code ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
