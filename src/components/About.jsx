import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-label">
          <span>01 / ABOUT ME</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>

        <div className="about-content">

          <div className="about-heading">
            <span className="about-eyebrow">
              BEHIND THE CODE
            </span>

            <h2>
              A DEVELOPER
              <br />
              WHO LOVES TO
              <br />
              <span>BUILD THINGS.</span>
            </h2>
          </div>

          <div className="about-description">

            <p className="about-main-text">
              Hey, I'm <strong>Prithew J Raj</strong> — a Computer
              Science Engineering student at Amrita Vishwa
              Vidyapeetham, Amritapuri.
            </p>

            <p>
              I enjoy turning ideas into functional digital
              experiences. From web applications to mobile
              development, I like exploring technologies and
              understanding how things work behind the scenes.
            </p>

            <p>
              I'm constantly learning, experimenting with new
              tools, and building projects that help me grow as
              a developer.
            </p>

            <div className="about-details">
              <div>
                <span>LOCATION</span>
                <strong>India</strong>
              </div>

              <div>
                <span>EDUCATION</span>
                <strong>B.Tech Computer Science</strong>
              </div>

              <div>
                <span>INTERESTS</span>
                <strong>Development / Technology</strong>
              </div>
            </div>

          </div>

        </div>

        <div className="about-bottom">
          <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
          <span>01 — ABOUT</span>
        </div>

      </div>

    </section>
  );
}

export default About;