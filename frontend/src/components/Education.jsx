import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Education({ education, certifications }) {
  return (
    <section id="education" className="education-section">
      <Container>
        <span className="section-label">Background</span>
        <h2 className="section-title">Education & Certifications</h2>
        <Row className="g-4">
          <Col lg={6}>
            <h3 className="h5 mb-3 text-accent">
              <i className="bi bi-mortarboard me-2" />
              Education
            </h3>
            {education.map((edu) => (
              <div key={edu.id} className="glass-card p-4 mb-3">
                <h4 className="h6 mb-1">{edu.degree}</h4>
                <p className="mb-1 text-secondary">{edu.institution}</p>
                {edu.period && (
                  <small className="text-muted">{edu.period}</small>
                )}
                {edu.distinction && (
                  <span className="distinction-badge ms-2">{edu.distinction}</span>
                )}
              </div>
            ))}
          </Col>
          <Col lg={6}>
            <h3 className="h5 mb-3 text-accent">
              <i className="bi bi-patch-check me-2" />
              Licences & Certifications
            </h3>
            <div className="cert-grid">
              {certifications.map((cert) => (
                <div key={cert.id} className="glass-card cert-card p-3">
                  <i className="bi bi-award text-accent mb-2 d-block fs-4" />
                  <h4 className="h6 mb-1">{cert.name}</h4>
                  {cert.issuer && (
                    <small className="text-muted d-block">{cert.issuer}</small>
                  )}
                  {cert.year && (
                    <small className="text-accent">{cert.year}</small>
                  )}
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .education-section {
          background: var(--bg-secondary);
        }
        .distinction-badge {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent);
          background: var(--accent-muted);
          padding: 0.2rem 0.6rem;
          border-radius: 0.25rem;
        }
        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1rem;
        }
        .cert-card {
          height: 100%;
        }
      `}</style>
    </section>
  );
}
