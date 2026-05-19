import Container from "react-bootstrap/Container";
import Badge from "react-bootstrap/Badge";

export default function Experience({ experiences }) {
  return (
    <section id="experience">
      <Container>
        <span className="section-label">Career</span>
        <h2 className="section-title">Professional Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="timeline-item glass-card p-4 mb-4">
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                <div>
                  <h3 className="h5 mb-1">{exp.title}</h3>
                  <p className="mb-0 text-accent fw-semibold">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <Badge
                  bg={exp.is_current ? "info" : "secondary"}
                  className="timeline-badge"
                >
                  {exp.start_date} – {exp.end_date}
                </Badge>
              </div>
              <ul className="timeline-highlights mb-0">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {index < experiences.length - 1 && (
                <div className="timeline-connector" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </Container>
      <style>{`
        .timeline-badge {
          font-weight: 500;
          padding: 0.4rem 0.75rem;
          background: var(--accent-muted) !important;
          color: var(--accent) !important;
        }
        .timeline-highlights {
          color: var(--text-secondary);
          padding-left: 1.25rem;
        }
        .timeline-highlights li {
          margin-bottom: 0.5rem;
        }
        .timeline-highlights li::marker {
          color: var(--accent);
        }
      `}</style>
    </section>
  );
}
