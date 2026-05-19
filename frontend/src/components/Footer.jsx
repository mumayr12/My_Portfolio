import Container from "react-bootstrap/Container";

export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer py-4">
      <Container className="text-center">
        <p className="mb-1">
          &copy; {year} {name}. Built with Django & React.
        </p>
        <p className="mb-0 small text-muted">
          <a href="#home" className="footer-link">
            Back to top
          </a>
        </p>
      </Container>
      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          color: var(--text-muted);
        }
        .footer-link {
          color: var(--accent);
          text-decoration: none;
        }
        .footer-link:hover {
          color: var(--accent-hover);
        }
      `}</style>
    </footer>
  );
}
