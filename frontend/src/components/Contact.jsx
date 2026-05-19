import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Contact({ profile }) {
  const links = [
    {
      icon: "bi-envelope",
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: "bi-telephone",
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: "bi-linkedin",
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: profile.linkedin,
      external: true,
    },
    {
      icon: "bi-geo-alt",
      label: "Location",
      value: profile.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <Container>
        <span className="section-label">Get in Touch</span>
        <h2 className="section-title">Let&apos;s Connect</h2>
        <Row className="justify-content-center">
          <Col lg={8}>
            <p className="text-center text-secondary mb-5">
              Open to opportunities in IT support, systems administration, and
              technical roles. I&apos;d love to hear from you.
            </p>
            <Row className="g-3">
              {links.map((link) => (
                <Col sm={6} key={link.label}>
                  <ContactCard {...link} />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
      <style>{`
        .contact-section {
          background: var(--bg-secondary);
        }
        .contact-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          text-decoration: none;
          color: inherit;
        }
        .contact-card:hover {
          color: var(--accent);
        }
        .contact-icon {
          width: 48px;
          height: 48px;
          border-radius: 0.75rem;
          background: var(--accent-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          color: var(--accent);
        }
      `}</style>
    </section>
  );
}

function ContactCard({ icon, label, value, href, external }) {
  const content = (
    <>
      <div className="contact-icon">
        <i className={`bi ${icon}`} />
      </div>
      <div>
        <div className="small text-muted">{label}</div>
        <div className="fw-semibold">{value}</div>
      </div>
    </>
  );

  if (!href) {
    return <div className="glass-card contact-card">{content}</div>;
  }

  return (
    <a
      href={href}
      className="glass-card contact-card"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
