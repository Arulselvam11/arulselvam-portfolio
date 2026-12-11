
"use client";

import { useState } from "react";
import { certifications } from "@/data/certifications";

const INITIAL_VISIBLE = 2;

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);

  const visibleCertifications = showAll
    ? certifications
    : certifications.slice(0, INITIAL_VISIBLE);

  return (
    <section id="certifications" className="scroll-mt-24 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
        Continuous learning
      </p>

      <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        Certifications<span className="text-muted">.</span>
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {visibleCertifications.map((certification) => (
          <a
            key={certification.name}
            href={certification.credentialUrl || certification.certificateFile || undefined}
            target="_blank"
            rel="noreferrer"
            className="group rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-surface-hover"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold transition-colors group-hover:text-white">
                  {certification.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted">
                  {certification.issuer}
                </p>

                <p className="mt-2 text-xs text-muted">
                  {certification.issued}
                </p>
              </div>

              <span className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>

      {certifications.length > INITIAL_VISIBLE && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-8 rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-surface"
        >
          {showAll ? "Show less ↑" : "View all certifications ↓"}
        </button>
      )}
    </section>
  );
}
