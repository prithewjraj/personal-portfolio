import { useRef, useState } from "react";

function Hero() {
  const portraitRef = useRef(null);

  const [position, setPosition] = useState({
    x: 50,
    y: 50,
  });

  const [isHovering, setIsHovering] = useState(false);

  function handleMouseMove(e) {
    if (!portraitRef.current) return;

    const rect = portraitRef.current.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPosition({ x, y });
  }

  function handleMouseLeave() {
    setIsHovering(false);
    setPosition({ x: 50, y: 50 });
  }

  return (
    <section className="hero" id="home">

      {/* Large Name */}

      <div className="hero-heading">
        <h1>
          <span className="outlined-name">PRITHEW</span>
          <span className="solid-name">J RAJ</span>
        </h1>
      </div>


      {/* Interactive Portrait */}

      <div
        className="portrait-container"
        ref={portraitRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src="/images/profile_bandw.webp"
          alt="Prithew black and white portrait"
          className="portrait-image portrait-bw"
          draggable="false"
        />

        <img
          src="/images/profile_colour.webp"
          alt=""
          aria-hidden="true"
          className="portrait-image portrait-color"
          draggable="false"
          style={{
            "--mouse-x": `${position.x}%`,
            "--mouse-y": `${position.y}%`,
            "--reveal-size": isHovering ? "145px" : "0px",
          }}
        />
      </div>


      {/* Introduction */}

      <div className="hero-intro">

        <p className="hero-role">
          Developer & CS Student
        </p>

        <p className="hero-description">
          I build digital experiences and practical software
          solutions, exploring the intersection of technology,
          creativity and problem-solving.
        </p>

        <a href="#work" className="primary-button">
          Explore My Work
          <span>↗</span>
        </a>

      </div>


      {/* Social Links */}

      <div className="hero-socials">

        {/* GitHub */}
        <a
          href="https://github.com/prithewjraj"
          target="_blank"
          rel="noreferrer"
          className="social-button"
          aria-label="GitHub"
        >
          <svg
            className="social-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
          </svg>
          <span className="social-label">GitHub</span>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="social-button"
          aria-label="LinkedIn"
        >
          <svg
            className="social-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M8 11v5M8 8v.01M12 16v-5m0 2.5c0-1.4 1-2.5 2.3-2.5s2.2 1 2.2 2.5V16" />
          </svg>
          <span className="social-label">LinkedIn</span>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/prithewjraj"
          target="_blank"
          rel="noreferrer"
          className="social-button"
          aria-label="Instagram"
        >
          <svg
            className="social-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
          </svg>
          <span className="social-label">Instagram</span>
        </a>

      </div>


      {/* Bottom Information */}

      <div className="hero-bottom">
        <span>BASED IN INDIA</span>
        <span>BUILDING & LEARNING EVERY DAY</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
}

export default Hero;