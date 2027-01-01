import './App.css'

const SERVICES = [
    {
        title: 'Mobile Development',
        description:
            'Native Android applications built with Kotlin and Jetpack Compose, engineered for performance and stability.',
    },
    {
        title: 'Web Platforms',
        description:
            'Responsive web applications, custom dashboards, and full-stack platforms tailored to business needs.',
    },
    {
        title: 'Cloud & Integrations',
        description:
            'API integrations, payment workflows, server administration, and reliable cloud deployments.',
    },
]

const CONTACT_EMAIL = 'agile.apps.play@gmail.com'

function App() {
    return (
        <div className="container">
            <header className="header">
                <div className="brand">Agile Apps</div>
                <h1>Building reliable mobile apps and modern web solutions.</h1>
                <p className="subtitle">
                    Software development studio focused on clean architecture, scalable
                    cloud infrastructure, and intuitive digital products.
                </p>
                <a className="btn" href={`mailto:${CONTACT_EMAIL}`}>
                    Get in touch
                </a>
            </header>

            <main>
                <section id="about" className="section">
                    <h2>About Us</h2>
                    <p className="about-text">
                        Agile Apps designs, builds, and maintains software products for web
                        and mobile platforms. We combine pragmatic engineering with modern
                        tooling to deliver fast, maintainable, and user-focused applications
                        from initial concept to production release.
                    </p>
                </section>

                <section id="services" className="section">
                    <h2>What We Do</h2>
                    <div className="grid">
                        {SERVICES.map((service) => (
                            <div className="card" key={service.title}>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="contact" className="section">
                    <h2>Contact</h2>
                    <p className="contact-text">
                        For business inquiries, support, or collaboration:
                    </p>
                    <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
                        {CONTACT_EMAIL}
                    </a>
                </section>
            </main>

            <footer className="footer">
                <span>© 2027 Agile Apps. All rights reserved.</span>
                <span>Software Development Studio</span>
            </footer>
        </div>
    )
}

export default App;
