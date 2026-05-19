import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useProfile } from "./hooks/useProfile";

export default function App() {
  const { profile, loading, error } = useProfile();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner-accent" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="loading-screen flex-column gap-3 d-flex">
        <p className="text-danger mb-0">
          {error || "Could not load portfolio. Is the Django server running?"}
        </p>
        <p className="text-secondary small">
          Start the backend: <code>python manage.py runserver</code>
        </p>
      </div>
    );
  }

  return (
    <>
      <Navbar name={profile.full_name} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience experiences={profile.experiences} />
        <Skills skills={profile.skills} />
        <Education
          education={profile.education}
          certifications={profile.certifications}
        />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.full_name} />
    </>
  );
}
