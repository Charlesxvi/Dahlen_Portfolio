import { useEffect, useRef, useState } from 'react'
import profilePortrait from './assets/profile-portrait.jpg'
import davaoFireTrucks from './assets/davao-fire-trucks.jpg'
import davaoGroupSession from './assets/davao-group-session.jpg'
import davaoComputerLab from './assets/davao-computer-lab.jpg'
import davaoJairosoftBuilding from './assets/davao-jairosoft-building.jpg'
import davaoJairosoftGroup from './assets/davao-jairosoft-group.jpg'
import davaoPldtSmart from './assets/davao-pldt-smart.jpg'
import './App.css'

type Page = 'home' | 'projects' | 'tour'

const pages: { id: Page; label: string }[] = [
  { id: 'home', label: 'Profile' },
  { id: 'projects', label: 'My work' },
  { id: 'tour', label: 'Davao journal' },
]

const currentYear = new Date().getFullYear()

const projects = [
  { number: '01', name: 'Trimbook', category: 'BARBER APPOINTMENTS', description: 'A mobile tool for keeping barbers and their clients in sync with appointments.', technologies: ['React Native', 'JavaScript'], url: 'https://github.com/Charlesxvi/Dahlen_Portfolio' },
  { number: '02', name: 'Movie Watchlists', category: 'FILM COLLECTION', description: 'A Java project for collecting films and keeping a personal watchlist organized.', technologies: ['Java'], url: 'https://github.com/Charlesxvi/Dahlen_Portfolio' },
  { number: '03', name: 'PHP Calculator', category: 'NUMBER-CRUNCHING TOOL', description: 'A compact calculator project created with PHP.', technologies: ['PHP'], url: 'https://github.com/Charlesxvi/Dahlen_Portfolio' },
]

const tourEntries = [
  { image: davaoFireTrucks, alt: 'Red fire service trucks and equipment inside a garage', location: 'LOCAL EMERGENCY SERVICES', title: 'Emergency response vehicles', caption: 'A look at the trucks and equipment used by local auxiliary services.' },
  { image: davaoGroupSession, alt: 'Students attending a presentation during an educational tour', location: 'EDUCATIONAL SESSION', title: 'Learning together', caption: 'Students listen to a presentation during the study tour.' },
  { image: davaoComputerLab, alt: 'Computer workstations and networking equipment in a laboratory', location: 'COMPUTER LABORATORY', title: 'Inside the lab', caption: 'A room of workstations and networking equipment, ready for hands-on learning.' },
  { image: davaoJairosoftBuilding, alt: 'Jairosoft JIT building framed by trees', location: 'JAIROSOFT JIT', title: 'A technology stop', caption: 'The Jairosoft JIT building, visited during the Davao trip.' },
  { image: davaoJairosoftGroup, alt: 'The study tour group standing outside Jairosoft JIT', location: 'JAIROSOFT JIT', title: 'A group visit', caption: 'The tour group gathers outside after visiting Jairosoft JIT.' },
  { image: davaoPldtSmart, alt: 'The PLDT Smart building as students arrive for a visit', location: 'PLDT SMART', title: 'Another industry visit', caption: 'The group arrives at the PLDT Smart site for a closer look.' },
]

function currentPage(): Page {
  const hash = window.location.hash.slice(1)
  return pages.some(({ id }) => id === hash) ? (hash as Page) : 'home'
}

function App() {
  const [page, setPage] = useState<Page>(currentPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof tourEntries)[number] | null>(null)
  const lightboxRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const syncPage = () => setPage(currentPage())
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  useEffect(() => {
    const lightbox = lightboxRef.current
    if (!lightbox) return
    if (selectedPhoto && !lightbox.open) lightbox.showModal()
    if (!selectedPhoto && lightbox.open) lightbox.close()
  }, [selectedPhoto])

  function navigate(nextPage: Page) {
    setPage(nextPage)
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={() => navigate('home')} aria-label="Charles Emerson Dahlen home">
          AJBE<span>.</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {pages.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={page === id ? 'nav-link active' : 'nav-link'} onClick={() => navigate(id)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main key={page} className={`page page-${page}`}>
        {page === 'home' && (
          <>
            <section className="hero-section" aria-labelledby="hero-title">
              <div className="hero-copy">
                <p className="eyebrow"><span className="signal-dot" /> IT STUDENT · DAVAO CITY</p>
                <div className="hero-heading-row">
                  <h1 id="hero-title">Charles Emerson<br /><span>Dahlen</span></h1>
                  <img className="profile-photo" src={profilePortrait} alt="Portrait of Charles Emerson Dahlen" />
                </div>
                <p className="hero-lede">Exploring ideas. Making them real.</p>
                <p className="hero-description">I study Information Technology at Holy Cross of Davao College, where I turn questions into code and keep discovering what thoughtful software can do.</p>
                <div className="hero-actions">
                  <a className="button button-accent" href="#projects" onClick={() => navigate('projects')}>See what I&apos;ve made</a>
                </div>
                <div className="hero-index"><span>01</span><i /> A QUICK INTRODUCTION</div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="art-noise" />
                <div className="portal portal-outer"><div className="portal portal-inner"><div className="portal-core" /></div></div>
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="orbit-label label-top">IDEAS IN ORBIT</div>
                <div className="art-caption"><span>THERE IS ALWAYS MORE TO DISCOVER</span><strong>STAY<br />CURIOUS.</strong></div>
                <span className="art-coordinate">07°04&apos;N 125°36&apos;E</span>
              </div>
            </section>

            <section className="about-section section-pad" id="about">
              <div className="section-heading">
                <p className="eyebrow">01 / A PERSON WHO LOVES TO BUILD</p>
                <h2>Beyond the <em>keyboard.</em></h2>
              </div>
              <div className="about-grid">
                <p className="about-intro">I&apos;m Charles, an IT student who enjoys understanding how things fit together and using that knowledge to create.</p>
                <div className="about-detail">
                  <p>Making projects is how I learn: I test ideas, work through the details, and grow with every challenge. There is always a new skill or problem waiting around the corner.</p>
                  <a className="text-link" href="#tour" onClick={() => navigate('tour')}>Read about a learning experience</a>
                </div>
              </div>
            </section>

            <section className="education-section section-pad">
              <div className="section-heading section-heading-inline">
                <div><p className="eyebrow">02 / WHERE I HAVE LEARNED</p><h2>My academic <em>path.</em></h2></div>
                <p className="section-aside">Each stage has helped<br />shape what comes next.</p>
              </div>
              <div className="education-list">
                <article className="education-row"><span className="education-step">01</span><div><h3>Elementary</h3><p>Cornelio Reta Sr. Elementary School</p></div></article>
                <article className="education-row"><span className="education-step">02</span><div><h3>High school</h3><p>Southern Philippines Polythechnic College Inc.</p></div></article>
                <article className="education-row"><span className="education-step">03</span><div><h3>Senior high school</h3><p>Holy Cross of Bunawan Inc - GAS</p></div></article>
                <article className="education-row"><span className="education-step">04</span><div><h3>College · In progress</h3><p>Holy Cross of Davao College · BS Information Technology</p></div><span className="education-mark current-mark">CURRENT</span></article>
              </div>
            </section>

          </>
        )}

        {page === 'projects' && (
          <section className="subpage-section project-page">
            <PageIntro number="01" eyebrow="BUILT THROUGH CURIOSITY" title={<>Selected <em>projects.</em></>} description="A few examples of what I have been practicing, exploring, and bringing to life." />
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-card-top"><span>{project.number} / FEATURED BUILD</span></div>
                  <p className="eyebrow">{project.category}</p>
                  <h2>{project.name}</h2>
                  <p className="project-description">{project.description}</p>
                  <div className="project-technologies" aria-label={`Technologies used: ${project.technologies.join(', ')}`}>
                    {project.technologies.map((technology) => <span className="technology-chip" key={technology}>{technology}</span>)}
                  </div>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore the code on GitHub</a>
                </article>
              ))}
            </div>
            <div className="project-coming"><span className="signal-dot" /><p>New work is underway. I&apos;ll share more as each project is ready to show.</p></div>
            <div className="subpage-footnote"><span>01</span><p>Small steps, steady progress.</p><span>3 BUILDS</span></div>
          </section>
        )}

        {page === 'tour' && (
          <section className="subpage-section tour-page">
            <PageIntro number="03" eyebrow="LEARNING BEYOND CAMPUS" title={<>A study trip to <em>Davao.</em></>} description="Scenes from local service, learning, and technology visits beyond the classroom." />
            <div className="tour-feature">
              <div className="tour-image-shade" />
              <span className="tour-image-label">TRAVEL LOG · PHILIPPINES</span>
              <div className="tour-title"><span>THREE DAYS, MANY NEW PERSPECTIVES</span><h2>Davao,<br /><em>Philippines.</em></h2></div>
              <span className="tour-image-index">THREE-DAY JOURNAL</span>
            </div>
            <div className="tour-album">
              <div className="tour-day-heading"><span className="eyebrow">FIELD ALBUM</span><h2>Six moments from the visit</h2><span className="tour-day-count">06 PHOTOS</span></div>
              <div className="tour-stop-grid">
                {tourEntries.map((entry, index) => (
                  <article className="tour-stop-card" key={entry.title}>
                    <button className="tour-photo-button" type="button" aria-label={`View larger image: ${entry.title}`} onClick={() => setSelectedPhoto(entry)}>
                      <img src={entry.image} alt={entry.alt} loading="lazy" decoding="async" />
                      <span className="tour-stop-number">{String(index + 1).padStart(2, '0')}</span>
                      <span className="tour-stop-content">
                        <span className="tour-location">{entry.location}</span>
                        <span className="tour-stop-title">{entry.title}</span>
                        <span className="tour-stop-caption">{entry.caption}</span>
                      </span>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <dialog
        className="photo-lightbox"
        ref={lightboxRef}
        aria-labelledby="lightbox-title"
        onClose={() => setSelectedPhoto(null)}
        onCancel={() => setSelectedPhoto(null)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setSelectedPhoto(null)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedPhoto(null)
        }}
      >
        {selectedPhoto && (
          <figure>
            <button className="lightbox-close" type="button" aria-label="Close photo" onClick={() => setSelectedPhoto(null)}>×</button>
            <img src={selectedPhoto.image} alt={selectedPhoto.alt} />
            <figcaption>
              <strong id="lightbox-title">{selectedPhoto.title}</strong>
              <span>{selectedPhoto.caption}</span>
            </figcaption>
          </figure>
        )}
      </dialog>

      <footer className="site-footer">
        <a className="wordmark footer-mark" href="#home" onClick={() => navigate('home')}>AJBE<span>.</span></a>
        <p>Learning with purpose. Creating for what&apos;s next.</p>
        <span>© {currentYear} CHARLES EMERSON DAHLEN</span>
      </footer>
    </div>
  )
}

function PageIntro({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: React.ReactNode; description: string }) {
  return <div className="page-intro"><span className="page-number">{number}</span><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-description">{description}</p></div></div>
}

export default App
