import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function About({ profile }) {
  return (
    <section id="about" className="about-section">
      <Container>
        <span className="section-label">About Me</span>
        <h2 className="section-title">Professional Summary</h2>
        <Row>
          <Col lg={8}>
            <div className="glass-card p-4 p-lg-5">
              <p className="mb-0 lead-summary">{profile.summary}</p>
            </div>
          </Col>
          <Col lg={4} className="mt-4 mt-lg-0">
            <QuickFacts profile={profile} />
          </Col>
        </Row>
      </Container>
      <style>{`
        .about-section {
          background: var(--bg-secondary);
        }
        .lead-summary {
          color: var(--text-secondary);
          font-size: 1.05rem;
          line-height: 1.8;
        }
        .fact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid var(--border);
        }
        .fact-item:last-child {
          border-bottom: none;
        }
        .fact-icon {
          width: 40px;
          height: 40px;
          border-radius: 0.5rem;
          background: var(--accent-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent);
          flex-shrink: 0;
        }
        .fact-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .fact-value {
          color: var(--text-primary);
          font-weight: 500;
        }
      `}</style>
    </section>
  );
}

function QuickFacts({ profile }) {
  const facts = [
    { icon: "bi-mortarboard", label: "Education", value: "BSc Computing — First Class" },
    { icon: "bi-geo-alt", label: "Location", value: profile.location },
    { icon: "bi-shield-check", label: "Focus", value: "IT, Systems & Support" },
    { icon: "bi-award", label: "Certifications", value: `${profile.certifications?.length || 0}+ credentials` },
  ];

  return (
    <div className="glass-card p-4">
      <h3 className="h5 mb-4">Quick Facts</h3>
      {facts.map((fact) => (
        <div key={fact.label} className="fact-item">
          <div className="fact-icon">
            <i className={`bi ${fact.icon}`} />
          </div>
          <div>
            <div className="fact-label">{fact.label}</div>
            <div className="fact-value">{fact.value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
