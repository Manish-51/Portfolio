import { Suspense, lazy, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useSectionScrollProgress } from "../../hooks/useSectionScrollProgress";
import { projectsData } from "../../data/projects";
import { internshipData } from "../../data/internships";
import { certificationsData } from "../../data/certifications";
import type { ProjectCategory } from "../../types";
import ProjectHighlights from "./ProjectHighlights";
import Button from "../ui/Button";

const Section3DScene = lazy(() => import("../three/Section3DScene"));

const CATEGORIES: (ProjectCategory | "All")[] = [
  "All",
  "Power BI Dashboard",
  "Full Stack",
  "Machine Learning",
  "Finance & Trading",
  "AI / ML",
  "Web App",
  "Mobile",
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progress = useSectionScrollProgress(sectionRef);

  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>(
    "All"
  );
  const gridRef = useScrollReveal<HTMLDivElement>(".project-card", {
    y: 40,
    stagger: 0.08,
  });
  const internshipRef = useScrollReveal<HTMLDivElement>(".internship-card", {
    y: 30,
    stagger: 0.1,
  });

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div ref={sectionRef} className="relative overflow-hidden">
      <Suspense fallback={null}>
        <Section3DScene section="projects" progress={progress} />
      </Suspense>

      <div className="mx-auto max-w-6xl px-6 pb-32 pt-32 relative z-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects & Real-World Experience"
          description="A portfolio of structured SQL datasets, Python-driven analytics, and Power BI dashboards — each engineered to solve real problems. Below, hands-on internships and apprenticeships that bridge classroom learning with industry delivery."
        />
      </div>

      {/* Visual Highlights carousel — full-bleed, outside inner padding */}
      <ProjectHighlights />

      <div className="mx-auto max-w-6xl px-6 pb-32 relative z-10">
        {/* ===== Internships & Apprenticeships Section ===== */}
        <section className="mb-24" aria-labelledby="internships-heading">
          <h2
            id="internships-heading"
            className="font-display text-2xl md:text-3xl text-amber-400 mb-8 flex items-center gap-3"
          >
            <span className="relative">
              <span className="relative z-10 bg-[#050608] px-3">Internships &amp; Apprenticeships</span>
              <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
            </span>
          </h2>

          <div ref={internshipRef} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {internshipData.map((exp) => (
              <TiltCard key={exp.id} dataCursor={exp.type.toUpperCase()} className="internship-card rounded-2xl">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-ivory-100/10 bg-obsidian-900/60 p-6 backdrop-blur-sm transition-all duration-500 hover:border-amber-400/40 hover:bg-obsidian-900/80 hover:shadow-[0_20px_50px_rgba(232,184,114,0.12)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 via-transparent to-emerald-400/5 opacity-0 transition duration-500 group-hover:opacity-100" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header with type badge */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1 min-w-0">
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400/80">
                          {exp.type === "internship" ? "Internship" : "Apprenticeship"}
                        </span>
                        <h3 className="mt-1.5 font-display text-xl group-hover:text-amber-300 transition-colors duration-300">
                          {exp.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-emerald-400">{exp.organization}</p>
                      </div>
                      <span className="flex-shrink-0 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-amber-300 whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm leading-relaxed text-ivory-100/70 flex-1">
                      {exp.description}
                    </p>

                    {/* Skills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-ivory-100/15 bg-obsidian-950/40 px-3 py-1 text-xs text-ivory-100/70 transition hover:border-amber-400/40 hover:text-amber-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Certificate Link */}
                    {exp.certificateUrl && (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300 transition-all hover:bg-emerald-400 hover:text-obsidian-950 hover:shadow-[0_0_15px_rgba(52,211,153,0.3)] group"
                        data-cursor="CERTIFICATE"
                      >
                        <span>View Certificate</span>
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>

          {/* View All Certificates Button */}
          <div className="mt-10 text-center">
            <Link to="/#certifications">
              <Button variant="outline" className="px-8 py-3" data-cursor="ALL_CERTS">
                View All Certificates →
              </Button>
            </Link>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-ivory-100/40">
              {certificationsData.length} certificates across Data &amp; Analytics, Academic, and Cloud
            </p>
          </div>
        </section>

        {/* ===== Projects Grid ===== */}
        <section aria-labelledby="projects-heading">
          <h2
            id="projects-heading"
            className="font-display text-2xl md:text-3xl text-amber-400 mb-8 flex items-center gap-3"
          >
            <span className="relative">
              <span className="relative z-10 bg-[#050608] px-3">Featured Projects</span>
              <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
            </span>
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`focus-ring rounded-full border px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat
                    ? "border-amber-400 bg-amber-400/15 text-amber-400 shadow-[0_0_15px_rgba(232,184,114,0.2)]"
                    : "border-ivory-100/15 text-ivory-100/60 hover:border-ivory-100/40 hover:text-ivory-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="grid gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <TiltCard key={project.id} dataCursor="PROJECT" className="project-card rounded-2xl">
                <article
                  id={project.id}
                  className={`group relative h-full overflow-hidden rounded-2xl border border-ivory-100/10 bg-gradient-to-br ${project.accent} p-8 backdrop-blur-sm transition-all duration-500 hover:border-amber-400/50 hover:shadow-[0_25px_60px_rgba(232,184,114,0.12)]`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/10 via-transparent to-emerald-400/10 opacity-0 transition duration-500 ease-out group-hover:opacity-100" />
                  <div className="absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-amber-400/20 blur-3xl opacity-0 transition duration-500 ease-out group-hover:opacity-100" />
                  <div className="absolute -left-10 -top-10 h-20 w-20 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition duration-500 ease-out group-hover:opacity-100" />

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs uppercase tracking-widest text-ivory-100/50">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-ivory-100/40">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl group-hover:text-amber-300 transition-colors duration-300">{project.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ivory-100/70">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-ivory-100/15 bg-obsidian-950/40 px-3 py-1 text-xs text-ivory-100/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.links && (
                        <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-widest">
                          {project.links.live && (
                            <Link
                              to={project.links.live}
                              data-cursor="LIVE"
                              className="focus-ring rounded text-amber-400 hover:underline font-semibold"
                            >
                              Open project →
                            </Link>
                          )}
                          {project.media?.some((item) => item.type === "file") && (
                            <a
                              href={project.media?.find((item) => item.type === "file")?.src}
                              download={project.media?.find((item) => item.type === "file")?.src.split("/").pop()}
                              rel="noopener noreferrer"
                              data-cursor="DOWNLOAD"
                              className="focus-ring rounded text-emerald-300 hover:text-emerald-200 hover:underline"
                            >
                              Download PBIX →
                            </a>
                          )}
                          {project.links.repo && (
                            <a
                              href={project.links.repo}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="CODE"
                              className="focus-ring rounded text-ivory-100/60 hover:text-ivory-100 hover:underline"
                            >
                              Source →
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-16 text-center text-ivory-100/50">
              No projects in this category yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}