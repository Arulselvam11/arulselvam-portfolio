
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
        My professional journey
      </p>

      <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        Experience<span className="text-muted">.</span>
      </h2>

      <div className="space-y-6">
        {experiences.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="rounded-xl border border-border bg-surface p-6 sm:p-8 transition-colors duration-300 hover:bg-surface-hover"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h3 className="text-xl font-semibold">{item.role}</h3>
                <p className="mt-2 text-sm text-foreground">
                  {item.company}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {item.employmentType} · {item.location}
                </p>
              </div>

              <p className="text-sm text-muted sm:text-right">
                {item.period}
              </p>
            </div>

            <ul className="mt-6 space-y-3">
              {item.description.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm leading-7 text-muted"
                >
                  <span className="text-foreground">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
