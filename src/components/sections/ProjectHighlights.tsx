import { useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { projectsData } from "../../data/projects";

export default function ProjectHighlights() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const CARD_WIDTH = 380; // px - approximate card + gap

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? CARD_WIDTH : -CARD_WIDTH, behavior: "smooth" });
    setTimeout(updateScrollState, 350);
  };

  return (
    <div className="relative py-20">
      {/* Header row */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-amber-400 block mb-3">
              Visual Highlights
            </span>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Project Highlights.
            </h2>
          </div>

          {/* Arrow controls */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                canScrollLeft
                  ? "border-ivory-100/30 text-ivory-100 hover:border-amber-400 hover:text-amber-400"
                  : "border-ivory-100/10 text-ivory-100/20 cursor-not-allowed"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M11 14L6 9L11 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                canScrollRight
                  ? "border-ivory-100/30 text-ivory-100 hover:border-amber-400 hover:text-amber-400"
                  : "border-ivory-100/10 text-ivory-100/20 cursor-not-allowed"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable cards strip — bleeds to edges */}
      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="flex gap-5 overflow-x-auto scroll-smooth px-6 pb-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          paddingLeft: "max(1.5rem, calc((100vw - 72rem) / 2))",
          paddingRight: "max(1.5rem, calc((100vw - 72rem) / 2))",
        }}
      >
        {projectsData.map((project) => (
          <Link
            key={project.id}
            to={project.links?.repo ?? project.links?.live ?? "#"}
            className="group flex-shrink-0 w-[340px] md:w-[370px] rounded-2xl overflow-hidden border border-ivory-100/10 hover:border-amber-400/60 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(232,184,114,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label={project.links?.repo ? `View ${project.title} on GitHub` : `View ${project.title}`}
          >
            {/* White logo panel */}
            <div className="relative bg-white flex items-center justify-center h-52 overflow-hidden">
              {project.logo ? (
                <img
                  src={project.logo}
                  alt={`${project.title} logo`}
                  className="w-48 h-28 object-contain transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <span className="text-obsidian-950/30 font-display text-2xl">
                  {project.title}
                </span>
              )}

              {/* Tech stack pills overlay at bottom of white panel */}
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-obsidian-950 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-ivory-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub badge overlay for projects with repo links */}
              {project.links?.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 z-10 flex items-center gap-1 rounded-full bg-[#24292F] px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-white hover:bg-[#2ea44f] transition-colors duration-300"
                  aria-label="View source on GitHub"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12c0 4.42 2.865 8.165 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.028 1.531 1.028.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.112-4.555-4.94 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.502.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.393.1 2.647.64.7 1.028 1.591 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.516-4.477-10-10-10z" />
                  </svg>
                  <span className="text-[8px]">GitHub</span>
                </a>
              )}
            </div>

            {/* Card info */}
            <div className="bg-obsidian-950 px-5 py-4 border-t border-ivory-100/10">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400 block mb-1.5">
                {project.category}
              </span>
              <h3 className="font-display text-lg leading-snug text-ivory-100 group-hover:text-amber-300 transition-colors duration-300">
                {project.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}