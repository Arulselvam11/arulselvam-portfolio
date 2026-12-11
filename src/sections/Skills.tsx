
const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "React.js",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "PHP",
      "Python",
      "Node.js",
      "Java Fundamentals",
    ],
  },
  {
    title: "Database & APIs",
    skills: [
      "MySQL",
      "SQL",
      "REST APIs",
      "API Integration",
    ],
  },
  {
    title: "Tools & Testing",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Playwright",
      "Software Testing",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
        My technical toolkit
      </p>

      <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        Technical Skills<span className="text-muted">.</span>
      </h2>

      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-border bg-surface p-6 transition-colors duration-300 hover:bg-surface-hover"
          >
            <h3 className="mb-5 text-lg font-semibold">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-border px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
