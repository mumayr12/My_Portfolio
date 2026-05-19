import Container from "react-bootstrap/Container";
import Badge from "react-bootstrap/Badge";

const CATEGORY_LABELS = {
  technical: "Technical",
  soft: "Professional",
  tools: "Tools & Platforms",
  general: "General",
};

export default function Skills({ skills }) {
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || "general";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills">
      <Container>
        <span className="section-label">Expertise</span>
        <h2 className="section-title">Skills & Competencies</h2>
        <div className="row g-4">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="col-md-4">
              <div className="glass-card p-4 h-100">
                <h3 className="h6 mb-3 text-accent">
                  {CATEGORY_LABELS[category] || category}
                </h3>
                <div className="d-flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <Badge key={skill.id} className="skill-badge">
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
      <style>{`
        .skill-badge {
          background: var(--accent-muted) !important;
          color: var(--text-primary) !important;
          font-weight: 500;
          padding: 0.5rem 0.85rem;
          border: 1px solid var(--border);
        }
      `}</style>
    </section>
  );
}
