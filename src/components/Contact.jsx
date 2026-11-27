import "./Contact.css";
import ChatButton from "./Chat/ChatButton";

const CONTACT_EMAIL = "contact.prithewjraj@gmail.com";

const SUBJECT = "Let's Discuss a Project";
const BODY = `Hi Prithew,

I came across your portfolio and would like to discuss a potential opportunity/project.

Here are the details:

`;

function getGmailLink() {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: SUBJECT,
    body: BODY,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

const GMAIL_LINK = getGmailLink();

const CONTACT_LINKS = [
  {
    label: "Email",
    icon: "✉",
    href: GMAIL_LINK,
  },
  {
    label: "GitHub",
    icon: "⌘",
    href: "https://github.com/prithewjraj",
  },
  {
    label: "LinkedIn",
    icon: "in",
    href: "https://www.linkedin.com/in/prithew-j-raj-aa7621396/",
  },
];

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-background" />

      <div className="contact-content">
        <div className="contact-availability">
          <span className="contact-status-dot" />
          Available for New Opportunities
        </div>

        <h2 className="contact-title">
          HAVE A PROJECT
          <br className="contact-mobile-break" />
          {" "}IN MIND?
        </h2>

        <p className="contact-description">
          Have an idea, an opportunity, or just want to connect?
          <br className="contact-desktop-break" />
          Let's create something meaningful together.
        </p>

        <a
          href={GMAIL_LINK}
          target="_blank"
          rel="noreferrer"
          className="contact-main-button"
        >
          Contact Me
          <span className="contact-button-arrow">↗</span>
        </a>
      </div>

      <div className="contact-footer">
        <div className="contact-identity">
          <ChatButton />
        </div>

        <div className="contact-socials">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="contact-social-link"
              aria-label={link.label}
            >
              <span className="contact-social-icon">
                {link.icon}
              </span>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="contact-bottom-note">
        <span>DESIGNED & BUILT BY PRITHEW</span>
        <span>© {new Date().getFullYear()} — ALL RIGHTS RESERVED</span>
      </div>
    </section>
  );
}

export default Contact;