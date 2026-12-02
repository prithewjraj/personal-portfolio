import { useEffect, useRef, useState } from "react";
import "./SelectedWork.css";

const FILTERS = ["All", "Real Project", "Exploration"];

/*
  Edit this list to add or change projects.
  - image: put files in public/images/projects/
  - category: must match one of the FILTERS above (except "All")
*/

const PROJECTS = [
  {
    id: 1,
    title: "Document OCR & Layout Analysis System",
    category: "Real Project",
    tags: ["FastAPI", "React", "OCR"],
    image: "/images/projects/ocr.png",
    gradient: "linear-gradient(135deg, #1b1b2f, #3a3a66)",
    link: "https://github.com/prithewjraj",
  },
  {
    id: 2,
    title: "Productivity Web App",
    category: "Exploration",
    tags: ["Next.js", "Supabase", "Tailwind"],
    image: "/images/projects/productivity.png",
    gradient: "linear-gradient(135deg, #0f2a2a, #1f6b5c)",
    link: "https://github.com/prithewjraj",
  },
  {
    id: 3,
    title: "Status Update Tracker for Tech Clubs",
    category: "Real Project",
    tags: ["Flutter", "Firebase", "Mobile App"],
    image: "/images/projects/tracker.png",
    gradient: "linear-gradient(135deg, #2b1a10, #8a4b1f)",
    link: "https://github.com/prithewjraj/status_update_tracker",
  },
  {
    id: 4,
    title: "Portfolio Website",
    category: "Real Project",
    tags: ["React","Vite","CSS", "JavaScript","Firebase"],
    image: "/images/projects/portfolio.png",
    gradient: "linear-gradient(135deg, #2b1a10, #8a4b1f)",
    link: "https://github.com/prithewjraj/portfolio"
  },
];

function SelectedWork() {
  const [active, setActive] = useState("All");
  const [inView, setInView] = useState(false);

  const gridRef = useRef(null);

  // Reveal project cards when the grid enters the viewport.
  // This keeps the existing staggered card animation.
  useEffect(() => {
    const el = gridRef.current;

    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const visibleProjects =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === active);

  return (
    <section className="work" id="selected-work">

      {/* Background watermark */}
      <div className="work-watermark" aria-hidden="true">
        PORTFOLIO
      </div>

      <div className="work-inner">

        {/* Section heading */}
        <h2
          className="work-title"
          data-reveal
          style={{ "--reveal-delay": "0ms" }}
        >
          /SELECTED WORK
        </h2>

        {/* Filters and View All */}
        <div className="work-toolbar">

          <div
            className="work-filters"
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`work-filter ${
                  active === filter ? "active" : ""
                }`}
                onClick={() => setActive(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <a
            href="https://github.com/prithewjraj?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="work-all"
            data-reveal
            style={{ "--reveal-delay": "200ms" }}
          >
            View All Work
            <span>↗</span>
          </a>

        </div>

        {/* Project cards */}
        <div
          ref={gridRef}
          className={`work-grid ${inView ? "in-view" : ""}`}
        >
          {visibleProjects.map((project, index) => (
            <a
              key={`${active}-${project.id}`}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="work-card"
              style={{ "--delay": `${index * 0.1}s` }}
            >

              {/* Project image */}
              <div
                className="work-thumb"
                style={{ background: project.gradient }}
              >
                <span className="work-placeholder" aria-hidden="true">
                  {String(project.id).padStart(2, "0")}
                </span>

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  draggable="false"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span className="work-badge">
                  {project.category}
                </span>

                <span className="work-open" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </div>

              {/* Project title */}
              <h3 className="work-name">
                {project.title}
              </h3>

              {/* Project technologies */}
              <div className="work-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="work-tag">
                    {tag}
                  </span>
                ))}
              </div>

            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SelectedWork;