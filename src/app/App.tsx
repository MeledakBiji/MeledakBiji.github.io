import { siteConfig } from '../data/site'

const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Lab', href: '#lab' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Back to top">
          {siteConfig.brand}
          <span className="wordmark-mark">®</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          {navigation.map((item) => (
            <a href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>
        <span className="availability">
          <span className="availability-dot" />
          OPEN TO OPPORTUNITIES
        </span>
      </header>

      <section className="hero section-shell" id="top">
        <p className="eyebrow">INDEPENDENT DEVELOPER · DIGITAL CRAFT</p>
        <h1>
          BUILD
          <br />
          <span>BEYOND</span>
          <br />
          EXPECTED<span className="hero-period">.</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-intro">
            I turn ambitious ideas into thoughtful digital experiences.
            This is a space for selected work, experiments, and things
            still in progress.
          </p>
          <a className="text-link" href="#work">
            EXPLORE THE WORK <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>FIELD NOTES / 001</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="content-section section-shell" id="work">
        <div className="section-heading">
          <p className="eyebrow">01 / SELECTED OUTPUT</p>
          <h2>WORK<span> IN PROGRESS.</span></h2>
        </div>
        <div className="placeholder-grid">
          <article className="project-card project-card-featured">
            <div className="project-art project-art-one">
              <span>PROJECT_001</span>
              <strong>FORM<br />FOLLOWS<br />FUNCTION.</strong>
            </div>
            <div className="project-meta">
              <span>Featured project placeholder</span>
              <span>CASE STUDY ↗</span>
            </div>
          </article>
          <article className="project-card">
            <div className="project-art project-art-two">
              <span>PROJECT_002</span>
              <strong>MAKE<br />IT MOVE.</strong>
            </div>
            <div className="project-meta">
              <span>Experiment placeholder</span>
              <span>EXPLORE ↗</span>
            </div>
          </article>
        </div>
      </section>

      <section className="content-section section-shell about-section" id="about">
        <p className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</p>
        <h2>CURIOUS BY<br />DEFAULT. <span>PRECISE<br />BY DESIGN.</span></h2>
        <p className="body-copy">
          A short introduction will live here. We will replace this
          placeholder with your real story, focus, and approach to building.
        </p>
      </section>

      <section className="content-section section-shell lab-section" id="lab">
        <div>
          <p className="eyebrow">03 / EXPERIMENTS & SIDE QUESTS</p>
          <h2>THE<br /><span>PLAYGROUND.</span></h2>
        </div>
        <p className="body-copy">
          Small ideas, creative coding, prototypes, and interactive
          experiments will be collected here.
        </p>
      </section>

      <footer className="site-footer section-shell" id="contact">
        <p className="eyebrow">HAVE A GOOD IDEA?</p>
        <a className="footer-cta" href="mailto:hello@example.com">
          LET'S TALK<span> ↗</span>
        </a>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteConfig.brand}</span>
          <span>BUILT WITH INTENTION.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default App
