const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Krishna Chaitanya Institute of Science & Technology",
    period: "Completed July 2024",
    score: "CGPA: 8.60",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "Sri Chandra Reddy Degree College, Nellore",
    period: "Completed November 2021",
    score: "CGPA: 7.13",
  },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
        Academic background
      </p>

      <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        Education<span className="text-muted">.</span>
      </h2>

      <div className="space-y-5">
        {education.map((item) => (
          <article
            key={item.degree}
            className="rounded-xl border border-border bg-surface p-6 sm:p-7"
          >
            <h3 className="text-lg font-semibold">{item.degree}</h3>

            <p className="mt-3 text-sm text-muted">{item.institution}</p>

            <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm text-muted">
              <span>{item.period}</span>
              <span>{item.score}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}