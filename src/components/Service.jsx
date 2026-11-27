import { useEffect, useRef, useState } from "react";
import "./Service.css";

const CONTACT_EMAIL = "contact.prithewjraj@gmail.com";

const SERVICES = [
  {
    id: "01",
    title: "UI/UX DESIGN",
    subtitle: "Interface & Experience",
    description:
      "Designing clean, intuitive and user-focused interfaces for websites, dashboards and mobile applications.",
    tags: ["Figma", "Wireframing", "Prototyping"],
    subject: "Regarding UI/UX Design Service",
    body: "Hi Prithew,\n\nI'm interested in your UI/UX design service and would like to discuss a project.\n\nProject details:\n",
    image: "/images/services/design.png",
    preview: "phones",
  },
  {
    id: "02",
    title: "WEB DEVELOPMENT",
    subtitle: "Websites & Applications",
    description:
      "Building responsive, modern websites and web applications with clean code and smooth user experiences.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    subject: "Regarding Web Development Service",
    body: "Hi Prithew,\n\nI'm interested in your web development service and would like to discuss a project.\n\nProject details:\n",
    image: "/images/services/web.png",
    preview: "browser",
  },
  {
    id: "03",
    title: "MOBILE APP DEV",
    subtitle: "Cross-platform Applications",
    description:
      "Creating cross-platform mobile applications using Flutter and Firebase, from initial idea to implementation.",
    tags: ["Flutter", "Firebase", "Dart"],
    subject: "Regarding Mobile App Development Service",
    body: "Hi Prithew,\n\nI'm interested in your mobile app development service and would like to discuss a project.\n\nProject details:\n",
    image: "/images/services/mobile.png",
    preview: "phones",
  },
];

function getGmailLink(service) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: service.subject,
    body: service.body,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

function Service() {
  const [inView, setInView] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const element = listRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="service" id="services">
      <div className="service-watermark" aria-hidden="true">
        SERVICES
      </div>

      <div className="service-container">
        {/* LEFT INTRODUCTION */}

        <div className="service-intro">
          <span data-reveal className="service-eyebrow">
            WHAT I DO
          </span>

          <h2
            data-reveal
            className="service-title"
            style={{ "--reveal-delay": "100ms" }}
          >
            /SERVICE
          </h2>

          <p
            data-reveal
            className="service-description"
            style={{ "--reveal-delay": "200ms" }}
          >
            Turning ideas into useful digital experiences through
            thoughtful design and development.
          </p>

          <div
            data-reveal
            className="service-availability"
            style={{ "--reveal-delay": "300ms" }}
          >
            <span className="service-status-dot"></span>
            <span>AVAILABLE FOR PROJECTS</span>
          </div>

          <div
            data-reveal
            className="service-intro-bottom"
            style={{ "--reveal-delay": "400ms" }}
          >
            <span>LET'S BUILD SOMETHING</span>
            <span className="service-intro-arrow">↗</span>
          </div>
        </div>

        {/* RIGHT SERVICES LIST */}

        <div
          ref={listRef}
          className={`service-list ${inView ? "in-view" : ""}`}
        >
          {SERVICES.map((service, index) => (
            <a
              key={service.id}
              href={getGmailLink(service)}
              target="_blank"
              rel="noreferrer"
              className="service-item"
              data-reveal
              style={{
                "--delay": `${index * 0.15}s`,
                "--reveal-delay": `${index * 150}ms`,
              }}
              aria-label={`${service.title} - send an email`}
            >
              <div className="service-item-content">
                {/* NUMBER */}

                <span className="service-number">
                  {service.id}
                </span>

                {/* SERVICE DETAILS */}

                <div className="service-details">
                  <div className="service-heading-row">
                    <h3 className="service-name">
                      {service.title}
                    </h3>

                    <span className="service-arrow">
                      ↗
                    </span>
                  </div>

                  <span className="service-subtitle">
                    {service.subtitle}
                  </span>

                  <p className="service-item-description">
                    {service.description}
                  </p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* HOVER PREVIEW */}

              <div className="service-preview" aria-hidden="true">
                {service.preview === "phones" ? (
                  <div className="mock mock-phones">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                ) : (
                  <div className="mock mock-browser">
                    <div className="mock-bar">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>

                    <div className="mock-hero"></div>

                    <div className="mock-lines">
                      <b></b>
                      <b></b>
                      <b></b>
                    </div>
                  </div>
                )}

                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  draggable="false"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Service;