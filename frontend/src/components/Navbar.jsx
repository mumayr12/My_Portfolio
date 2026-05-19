import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import NavbarBootstrap from "react-bootstrap/Navbar";

const NAV_ITEMS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ name }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <NavbarBootstrap
      expand="lg"
      fixed="top"
      className={`portfolio-nav ${scrolled ? "scrolled" : ""}`}
    >
      <Container>
        <NavbarBootstrap.Brand href="#home" className="nav-brand">
          {name?.split(" ")[0] || "Portfolio"}
          <span className="text-accent">.</span>
        </NavbarBootstrap.Brand>
        <NavbarBootstrap.Toggle aria-controls="main-nav" />
        <NavbarBootstrap.Collapse id="main-nav">
          <Nav className="ms-auto gap-lg-3">
            {NAV_ITEMS.map((item) => (
              <Nav.Link key={item.href} href={item.href} className="nav-link-custom">
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </NavbarBootstrap.Collapse>
      </Container>
      <style>{`
        .portfolio-nav {
          background: transparent;
          padding: 1rem 0;
          transition: background 0.3s, box-shadow 0.3s, padding 0.3s;
        }
        .portfolio-nav.scrolled {
          background: rgba(10, 14, 23, 0.92);
          backdrop-filter: blur(12px);
          box-shadow: 0 1px 0 var(--border);
          padding: 0.6rem 0;
        }
        .nav-brand {
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary) !important;
        }
        .nav-link-custom {
          color: var(--text-secondary) !important;
          font-weight: 500;
          font-size: 0.9rem;
          transition: color 0.2s;
        }
        .nav-link-custom:hover {
          color: var(--accent) !important;
        }
        .navbar-toggler {
          border-color: var(--border);
        }
        .navbar-toggler-icon {
          filter: invert(1);
        }
      `}</style>
    </NavbarBootstrap>
  );
}
