
const email = "arulselvamanandraj@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
        What's next?
      </p>

      <h2 className="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Get in Touch<span className="text-muted">.</span>
      </h2>

      <p className="max-w-xl text-base leading-8 text-muted">
        I'm open to discussing software development opportunities,
        interesting projects, and ideas. Feel free to reach out.
      </p>

      <a
        href={`mailto:${email}`}
        className="mt-8 inline-block rounded-md border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
      >
        Say Hello →
      </a>

      <p className="mt-5 text-sm text-muted">
        {email}
      </p>
    </section>
  );
}
