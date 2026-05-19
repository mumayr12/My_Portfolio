import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Hero({ profile }) {
  const initials = profile.full_name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-grid" aria-hidden="true" />
      <Container className="position-relative">
        <Row className="align-items-center min-vh-100 py-5">
          <Col lg={7} className="fade-in">
            <p className="hero-greeting mb-2">Hello, I&apos;m</p>
            <h1 className="hero-name display-3 fw-bold mb-3">
              {profile.full_name}
            </h1>
            <h2 className="hero-title h4 mb-4">{profile.title}</h2>
            <p className="hero-tagline lead mb-4">{profile.hero_tagline}</p>
            <HeroButtons profile={profile} />
            <div className="hero-meta d-flex flex-wrap gap-4 mt-5 text-secondary">
              <span>
                <i className="bi bi-geo-alt me-2 text-accent" />
                {profile.location}
              </span>
              <span>
                <i className="bi bi-envelope me-2 text-accent" />
                {profile.email}
              </span>
            </div>
          </Col>
          <Col lg={5} className="d-none d-lg-flex justify-content-center fade-in">
            <div className="hero-avatar">{initials}</div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .hero-section {
          position: relative;
          background: var(--gradient-hero);
          overflow: hidden;
        }
        .hero-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(168, 85, 247, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black, transparent);
        }
        .hero-greeting {
          color: var(--accent);
          font-weight: 600;
          letter-spacing: 0.05em;
        }
        .hero-name {
          background: linear-gradient(135deg, #f1f5f9 30%, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-title {
          color: var(--text-secondary);
          font-weight: 500;
        }
        .hero-tagline {
          color: var(--text-muted);
          max-width: 540px;
        }
        .hero-avatar {
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-muted), rgba(168, 85, 247, 0.05));
          border: 2px solid rgba(168, 85, 247, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          font-weight: 700;
          color: var(--accent);
          box-shadow: var(--shadow-glow);
        }
      `}</style>
    </section>
  );
}

function HeroButtons({ profile }) {
  return (
    <div className="d-flex flex-wrap gap-3">
      <a href="#experience" className="btn btn-accent">
        View Experience
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline-accent"
      >
        <i className="bi bi-linkedin me-2" />
        LinkedIn
      </a>
    </div>
  );
}
