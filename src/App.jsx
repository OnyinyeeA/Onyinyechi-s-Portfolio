import './App.css'

const projects = [
  {
    title: 'TechEd Academy',
    description:
      'A full-stack online learning platform connecting students with structured courses, instructors, and hands-on coding projects.',
    image: '/projects/teched-academy-desktop.png',
    imageAlt: 'TechEd Academy desktop homepage showing its navigation and hero section',
    mobileImage: '/projects/teched-academy-iphone-16.png',
    url: 'https://teched-academy-app.vercel.app/',
    tags: ['React', 'JavaScript', 'Supabase'],
  },
  {
    title: 'Apex Dreams Ltd',
    description:
      'A responsive brand website for RootMax Bitters, featuring its premium product, African botanical roots, and brand story.',
    image: '/projects/apex-dreams-desktop.png',
    imageAlt: 'Apex Dreams Ltd desktop homepage featuring RootMax Bitters',
    mobileImage: '/projects/apex-dreams-mobile.png',
    mobileImageAlt: 'Apex Dreams Ltd homepage displayed on a mobile screen',
    url: 'https://github.com/OnyinyeeA/Apex-Dreams-homepage',
    tags: ['Web Design', 'Responsive UI', 'Branding'],
  },
  {
    title: 'Aptech Computer Education',
    description:
      'A responsive education landing page highlighting Aptech career opportunities, international certification, and the JPTP program.',
    image: '/projects/aptech-desktop.png',
    imageAlt: 'Aptech Computer Education desktop landing page',
    mobileImage: '/projects/aptech-mobile.png',
    mobileImageAlt: 'Aptech Computer Education mobile landing page',
    url: 'https://github.com/OnyinyeeA/Aptech-Landingpage',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'TravelSmart',
    description:
      'A responsive travel discovery platform designed to help users explore destinations, trip itineraries, and curated travel guides.',
    image: '/projects/travelsmart.png',
    imageAlt: 'TravelSmart website screenshot',
    url: 'https://github.com/OnyinyeeA/TravelSmart',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 19.3c-4.2 1.3-4.2-2.2-5.8-2.6m11.6 5v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6 3.7 5 4 5 4a4.4 4.4 0 0 0-.1 3.2 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6a2.7 2.7 0 0 0-.8 2.1v3.1" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.5Z" />
      <path d="M8.4 7.8c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.2 1.5 2.1 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.4-.8-.2-1.8-.6-3-1.6-1.5-1.2-2.5-2.7-2.8-3.6-.4-.9-.4-1.8.3-2.6Z" />
    </svg>
  )
}

function handleInquirySubmit(event) {
  event.preventDefault()
  const formData = new FormData(event.currentTarget)
  const name = String(formData.get('name') || '').trim()
  const email = String(formData.get('email') || '').trim()
  const inquiry = String(formData.get('inquiry') || '').trim()
  const destination = formData.get('destination')

  const message = [
    'Portfolio inquiry',
    `Name: ${name}`,
    email ? `Email: ${email}` : '',
    '',
    inquiry,
  ]
    .filter(Boolean)
    .join('\n')

  if (destination === 'email') {
    const subject = encodeURIComponent(`Project Inquiry from ${name}`)
    window.location.href = `mailto:estheronyinyechin@gmail.com?subject=${subject}&body=${encodeURIComponent(message)}`
    return
  }

  window.location.href = `https://wa.me/2348065897020?text=${encodeURIComponent(message)}`
}

function App() {
  return (
    <div className="site">
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Onyinyechi home">
            O<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <ArrowIcon />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <h1 id="hero-heading">
              Hi, I&apos;m <em>Onyinyechi.</em>
              <br />
              I build scalable web apps
              <br />
              &amp; teach people to code.
            </h1>
            <div className="hero-bottom">
              <p>
                Full-stack web developer and tech educator crafting clean user
                interfaces, reliable backends, and practical digital products.
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#work">
                  View selected work <ArrowIcon />
                </a>
                <a className="secondary-button" href="#contact">
                  Start a project
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <div className="about-label">About me</div>
          <div className="about-content">
            <h2 id="about-heading">
              I turn complex ideas into <em>fast, reliable</em> web products.
            </h2>
            <p>
              As a software engineer and web development instructor, I build
              end-to-end applications using React, JavaScript, Python, PHP, and
              modern databases. Whether I&apos;m shipping a client platform or
              mentoring developers, I focus on clean architecture, clarity, and
              real-world usability.
            </p>
          </div>
        </section>

        <section className="capabilities" id="skills" aria-labelledby="skills-heading">
          <div className="section-heading">
            <p>What I bring</p>
            <h2 id="skills-heading">Skills &amp; experience</h2>
          </div>
          <div className="capabilities-grid">
            <div className="capability-column">
              <h3>Tech Stack &amp; Core Skills</h3>
              <div className="skills" aria-label="Technical and design skills">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>JavaScript (ES6+)</span>
                <span>React</span>
                <span>Python</span>
                <span>PHP</span>
                <span>MySQL</span>
                <span>Supabase</span>
                <span>UI/UX Design</span>
                <span>Technical Teaching</span>
                <span>Project Management</span>
              </div>
            </div>
            <div className="capability-column">
              <p className="experience-kicker">END-TO-END EXECUTION</p>
              <h3>Experience</h3>
              <p className="experience-intro">
                From designing responsive interfaces to structuring databases
                and teaching engineering fundamentals, I own the full lifecycle.
              </p>
              <ul className="experience-list">
                <li>
                  <span className="experience-index">01</span>
                  <div>
                    <h4>Frontend Architecture &amp; UI</h4>
                    <p>
                      Building responsive, accessible web applications with
                      clean component design and smooth interactions.
                    </p>
                    <div className="experience-tags">
                      <span>React</span>
                      <span>JavaScript</span>
                      <span>HTML &amp; CSS</span>
                    </div>
                  </div>
                </li>
                <li>
                  <span className="experience-index">02</span>
                  <div>
                    <h4>Backend Logic &amp; APIs</h4>
                    <p>
                      Developing authentication, server-side workflows, and
                      scalable business logic.
                    </p>
                    <div className="experience-tags">
                      <span>Python</span>
                      <span>PHP</span>
                    </div>
                  </div>
                </li>
                <li>
                  <span className="experience-index">03</span>
                  <div>
                    <h4>Database Design &amp; Cloud</h4>
                    <p>
                      Structuring relational data, real-time storage, and
                      persistent user systems.
                    </p>
                    <div className="experience-tags">
                      <span>MySQL</span>
                      <span>Supabase</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <p>Selected work</p>
            <h2 id="work-heading">Projects I&apos;m proud of</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div
                  className={`project-preview${project.mobileImage ? ' project-preview-with-mobile' : ''}${project.title === 'TechEd Academy' ? ' project-preview-teched' : ''}`}
                >
                  <img src={project.image} alt={project.imageAlt} />
                  {project.mobileImage && (
                    <img
                      className="project-mobile-preview"
                      src={project.mobileImage}
                      alt={project.mobileImageAlt || `${project.title} homepage displayed at mobile size`}
                    />
                  )}
                  {project.url && (
                    <a
                      className="project-preview-overlay"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} project`}
                    >
                      View project <ArrowIcon />
                    </a>
                  )}
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="projects-more">
            <a
              className="primary-button projects-more-button"
              href="https://github.com/OnyinyeeA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="See more projects on GitHub"
            >
              See more<ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <p>Have a project or role in mind?</p>
          <h2 id="contact-heading">Let&apos;s build something great together.</h2>
          <div className="contact-links">
            <a href="mailto:estheronyinyechin@gmail.com" aria-label="Send an email to Onyinyechi">
              <MailIcon />
            </a>
            <a
              href="https://github.com/onyinyeeA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Onyinyechi's GitHub profile"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://wa.me/2348065897020"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Onyinyechi on WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
          <form className="feedback-form" onSubmit={handleInquirySubmit}>
            <h3>Send a message</h3>
            <p className="feedback-note">
              Choose WhatsApp or Email—your app will open with your message ready
              to send.
            </p>
            <fieldset className="delivery-options">
              <legend>Send message via</legend>
              <label>
                <input
                  type="radio"
                  name="destination"
                  value="whatsapp"
                  defaultChecked
                />
                WhatsApp
              </label>
              <label>
                <input type="radio" name="destination" value="email" />
                Email
              </label>
            </fieldset>
            <label>
              Your name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Your email <span>(optional)</span>
              <input name="email" type="email" autoComplete="email" />
            </label>
            <label>
              Project details or message
              <textarea name="inquiry" rows="5" required />
            </label>
            <button type="submit" className="primary-button">
              Continue to send
            </button>
          </form>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Onyinyechi</p>
        <div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App