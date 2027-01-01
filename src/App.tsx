import logo from './assets/logo.png'
import './App.css'

const CONTACT_EMAIL = 'agile.apps.play@gmail.com'

const SERVICES = [
  {
    title: 'Mobile Development',
    description:
        'Native Android applications engineered with clean architecture, smooth interfaces, and reliable offline-first behavior.',
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
    ),
  },
  {
    title: 'Web Platforms',
    description:
        'Fast, responsive web applications, internal dashboards, and customer-facing products built with modern TypeScript stacks.',
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
    ),
  },
  {
    title: 'Cloud & Integrations',
    description:
        'API design, third-party service integrations, payment workflows, and dependable server infrastructure ready to scale.',
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
    ),
  },
]

const PRINCIPLES = [
  {
    step: '01',
    title: 'Pragmatic Engineering',
    description:
        'We focus on maintainable code and straightforward architecture rather than unnecessary complexity.',
  },
  {
    step: '02',
    title: 'Iterative Delivery',
    description:
        'Short development cycles, transparent milestones, and early testing ensure products stay aligned with real user needs.',
  },
  {
    step: '03',
    title: 'Reliability First',
    description:
        'From responsive UI states to production deployments, stability and performance are built in from day one.',
  },
]

const TECHNOLOGIES = [
  'Kotlin',
  'Jetpack Compose',
  'TypeScript',
  'React',
  'Vite',
  'Node.js',
  'REST APIs',
  'Google Cloud',
  'Linux / Debian',
]

function App() {
  return (
      <div className="page">
        <header className="navbar">
          <div className="container navbar-inner">
            <a href="#top" className="brand">
              <img src={logo} alt="Agile Apps logo" className="brand-logo" />
              <span>Agile Apps</span>
            </a>

            <nav className="nav-links" aria-label="Main navigation">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#approach">Approach</a>
              <a href="#contact" className="nav-cta">
                Contact
              </a>
            </nav>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="container hero-grid">
              <div>
                <div className="eyebrow">Software Development Studio</div>
                <h1>Building reliable mobile apps and modern web solutions.</h1>
                <p className="hero-subtitle">
                  Agile Apps designs, builds, and maintains digital products with
                  clean architecture, crisp interfaces, and dependable cloud
                  infrastructure.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}`}>
                    Get in touch
                  </a>
                  <a className="btn btn-secondary" href="#services">
                    Explore services
                  </a>
                </div>
              </div>

              <div className="hero-visual">
                <div className="logo-showcase">
                  <img src={logo} alt="Agile Apps brand mark" />
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="section">
            <div className="container about-layout">
              <div className="about-body">
                <div className="section-label">About Us</div>
                <div className="section-header" style={{ marginBottom: 24 }}>
                  <h2>Engineering software that stays fast and maintainable.</h2>
                </div>
                <p>
                  Agile Apps is an independent software development studio
                  dedicated to turning practical ideas into dependable web and
                  mobile applications.
                </p>
                <p>
                  From initial architecture and UI prototyping to integration,
                  deployment, and ongoing maintenance, we emphasize clarity,
                  performance, and long-term code quality.
                </p>
              </div>

              <aside className="stack-box">
                <h3>Core Technologies</h3>
                <div className="tag-list">
                  {TECHNOLOGIES.map((tech) => (
                      <span className="tag" key={tech}>
                    {tech}
                  </span>
                  ))}
                </div>
              </aside>
            </div>
          </section>

          <section id="services" className="section section-subtle">
            <div className="container">
              <div className="section-header">
                <div className="section-label">What We Do</div>
                <h2>Full-cycle software development</h2>
                <p>
                  Focused technical capabilities across mobile, web, and backend
                  systems.
                </p>
              </div>

              <div className="cards-3">
                {SERVICES.map((service) => (
                    <article className="card" key={service.title}>
                      <div className="icon-box">{service.icon}</div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </article>
                ))}
              </div>
            </div>
          </section>

          <section id="approach" className="section">
            <div className="container">
              <div className="section-header">
                <div className="section-label">How We Work</div>
                <h2>Built for clarity and steady progress</h2>
              </div>

              <div className="cards-3">
                {PRINCIPLES.map((item) => (
                    <article className="card" key={item.step}>
                      <div className="step-number">{item.step}</div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="section section-subtle" style={{ borderBottom: 'none' }}>
            <div className="container">
              <div className="contact-card">
                <div>
                  <h2>Let’s discuss your project</h2>
                  <p>
                    For business inquiries, technical support, or collaboration,
                    reach out directly by email.
                  </p>
                </div>
                <a className="btn btn-white" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <div className="footer-brand">
              <img src={logo} alt="Agile Apps" />
              <span>Agile Apps</span>
            </div>
            <span>© 2027 Agile Apps. All rights reserved.</span>
          </div>
        </footer>
      </div>
  )
}

export default App