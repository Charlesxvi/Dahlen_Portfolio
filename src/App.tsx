import { useEffect, useState } from 'react'
import certificatePdf from './assets/NetBasic_Certificate.pdf'
import portrait from './assets/Khamir_Picture.jpg'
import cebu1 from './assets/CEBU1.jpg'
import cebu2 from './assets/CEBU2.jpg'
import cebu3 from './assets/CEBU3.jpg'
import cebu4 from './assets/CEBU4.jpg'
import cebu5 from './assets/CEBU5.jpg'
import cebu6 from './assets/CEBU6.jpg'
import cebu7 from './assets/CEBU7.jpg'
import cebu8 from './assets/CEBU8.jpg'
import cebu9 from './assets/CEBU9.jpg'
import cebu10 from './assets/CEBU10.jpg'
import cebu11 from './assets/CEBU11.jpg'
import './App.css'

type Page = 'home' | 'projects' | 'certificates' | 'tour'

const pages: { id: Page; label: string }[] = [
  { id: 'home', label: 'About me' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'tour', label: 'Cebu tour' },
]

const skills = [
  'TypeScript', 'CSS', 'Java', 'C++', 'Python', 'C#', 'C', 'JavaScript',
  'HTML', 'MySQL', 'Tailwind CSS', 'Node.js', 'PHP',
]

const githubProfiles = 'https://github.com/khamircarlobarcenilla-cloud'
const currentYear = new Date().getFullYear()

const projects = [
  { number: '01', name: 'Trimbook', category: 'BARBERING SCHEDULING SYSTEM', description: 'A scheduling system designed to help barbers and clients manage appointments.', technologies: ['React Native', 'JavaScript'], url: 'https://github.com/khamircarlobarcenilla-cloud/trimbookProject' },
  { number: '02', name: 'Movie Watchlists', category: 'MOVIE TRACKER', description: 'A place to organize movies and keep track of a personal watchlist.', technologies: ['Java'], url: 'https://github.com/khamircarlobarcenilla-cloud/MovieWatchlistADV' },
  { number: '03', name: 'PHP Calculator', category: 'CALCULATOR', description: 'A calculator project built with PHP.', technologies: ['PHP'], url: 'https://github.com/khamircarlobarcenilla-cloud/PHPCALCULATOR' },
]

const tourDays = [
  {
    day: 'DAY 01',
    title: 'First stops, new systems.',
    entries: [
      { image: cebu1, location: 'THE JOURNEY', title: 'On our way to Cebu', caption: 'Day one began at the airport, ready to fly to Cebu with the group.' },
      { image: cebu2, location: 'MARIOSOFT SOLUTIONS INC.', title: 'Behind the systems', caption: 'We learned how Mariosoft Solutions builds and runs its systems.' },
      { image: cebu3, location: 'SOMAC', title: 'A good meal together', caption: 'A Korean buffet dinner at SOMAC. Good food and a welcome break.' },
      { image: cebu4, location: 'CUBEWORKS TECHNOLOGY', title: 'A look inside CubeWorks', caption: 'A visit to CubeWorks Technology Consulting and Solutions Inc.' },
    ],
  },
  {
    day: 'DAY 02',
    title: 'Ideas made real.',
    entries: [
      { image: cebu5, location: 'RIVAN IT CEBU', title: 'Knowledge shared', caption: 'We learned that RIVAN IT Cebu shares its knowledge with people who are willing to learn, even in a short time.' },
      { image: cebu6, location: 'MATA TECHNOLOGY INC.', title: 'From idea to reality', caption: 'MATA showed us how technology can transform ideas into something real.' },
      { image: cebu7, location: 'ANJO WORLD', title: 'A little fun, too', caption: 'Our time to enjoy Cebu together at Anjo World.' },
    ],
  },
  {
    day: 'DAY 03',
    title: 'Looking up, looking out.',
    entries: [
      { image: cebu8, location: 'SANSAN GLOBAL DEVELOPMENT CENTER', title: 'Big ideas, big partners', caption: 'We visited a large development center and learned about its partnerships with well-known brands.' },
      { image: cebu9, location: 'PLAZA SUGBO', title: 'A Cebu landmark', caption: 'This is the Basilica Minore del Santo Niño, beside the Magellan’s Cross Pavilion in Cebu City.' },
      { image: cebu10, location: 'PAGASA VISAYAS PLANETARIUM', title: 'A universe to explore', caption: 'At the planetarium, we explored the planets and the space around us.' },
      { image: cebu11, location: 'INSIDE THE PLANETARIUM', title: 'Under the stars', caption: 'The planetarium show made learning about the universe an experience we could enjoy together.' },
    ],
  },
]

function currentPage(): Page {
  const hash = window.location.hash.slice(1)
  return pages.some(({ id }) => id === hash) ? (hash as Page) : 'home'
}

function App() {
  const [page, setPage] = useState<Page>(currentPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const syncPage = () => setPage(currentPage())
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText('undecidedpanda')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  function navigate(nextPage: Page) {
    setPage(nextPage)
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={() => navigate('home')} aria-label="Khamir Carlo home">
          KC<span>.</span>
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
        <a className="header-contact" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main key={page} className={`page page-${page}`}>
        {page === 'home' && (
          <>
            <section className="hero-section" aria-labelledby="hero-title">
              <div className="hero-copy">
                <p className="eyebrow"><span className="signal-dot" /> BSIT STUDENT · DAVAO CITY</p>
                <h1 id="hero-title">Khamir Carlo<br /><span>Barcenilla</span></h1>
                <p className="hero-lede">Curious by nature. Building one line at a time.</p>
                <p className="hero-description">I&apos;m a Bachelor of Science in Information Technology student at Holy Cross of Davao College, exploring code, creative ideas, and the worlds we can make with both.</p>
                <div className="hero-actions">
                  <a className="button button-lime" href="#projects" onClick={() => navigate('projects')}>Explore my work <span aria-hidden="true">↘</span></a>
                  <a className="text-link" href="#contact">Say hello <span aria-hidden="true">↗</span></a>
                </div>
                <div className="hero-index"><span>01</span><i /> A LITTLE ABOUT ME</div>
              </div>
              <div className="hero-art" role="img" aria-label="A vivid nebula in a deep space scene">
                <span className="alien-sticker hero-sticker" aria-hidden="true"><i /><i /><b /></span>
                <DoodleSticker character="rick" className="sticker-hero-rick" />
                <DoodleSticker character="morty" className="sticker-hero-morty" />
                <div className="art-noise" />
                <div className="portal portal-outer"><div className="portal portal-inner"><div className="portal-core" /></div></div>
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="orbit-label label-top">A MIND IN MOTION <span>✳</span></div>
                <div className="art-caption"><span>THE NEXT IDEA IS OUT THERE</span><strong>KEEP<br />LOOKING.</strong></div>
                <span className="art-coordinate">07°04&apos;N 125°36&apos;E</span>
                <span className="spark spark-a">✳</span><span className="spark spark-b">+</span><span className="spark spark-c">·</span>
              </div>
              <a className="scroll-hint" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
            </section>

            <section className="about-section section-pad" id="about">
              <DoodleSticker character="morty" className="sticker-about" />
              <div className="section-heading">
                <p className="eyebrow">01 / THE HUMAN BEHIND THE SCREEN</p>
                <h2>A little about <em>me.</em></h2>
              </div>
              <div className="about-grid">
                <figure className="about-portrait"><img src={portrait} alt="Khamir Carlo Barcenilla" /><figcaption>KHAMIR CARLO BARCENILLA <span>· BSIT STUDENT</span></figcaption></figure>
                <p className="about-intro">I&apos;m Khamir, an IT student who likes figuring out how things work and turning that curiosity into code.</p>
                <div className="about-detail">
                  <p>From the first idea to the final details, I enjoy learning by making. I&apos;m building my skills one project at a time and looking forward to the problems I haven&apos;t met yet.</p>
                  <a className="text-link" href="#tour" onClick={() => navigate('tour')}>A little more about my journey <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </section>

            <section className="skills-section section-pad">
              <DoodleSticker character="rick" className="sticker-skills" />
              <div className="section-heading section-heading-inline">
                <div><p className="eyebrow">02 / THINGS I SPEAK</p><h2>My tech <em>stack.</em></h2></div>
                <p className="section-aside">Tools I&apos;ve explored so far.<br />Always room for one more.</p>
              </div>
              <div className="skill-list" aria-label="Programming languages and technologies">
                {skills.map((skill, index) => <span className="skill-chip" key={skill}><small>{String(index + 1).padStart(2, '0')}</small>{skill}</span>)}
              </div>
              <p className="skills-note"><span>✳</span> A growing toolkit, not a finished list.</p>
            </section>

            <section className="education-section section-pad">
              <DoodleSticker character="morty" className="sticker-education" />
              <div className="section-heading section-heading-inline">
                <div><p className="eyebrow">03 / THE LEARNING YEARS</p><h2>My <em>education.</em></h2></div>
                <p className="section-aside">Every chapter brought<br />something new.</p>
              </div>
              <div className="education-list">
                <article className="education-row"><span className="education-step">01</span><div><h3>Elementary</h3><p>Holy Cross of Davao College · Saint Francis Xavier Learning Center</p></div><span className="education-mark">✳</span></article>
                <article className="education-row"><span className="education-step">02</span><div><h3>High school</h3><p>Holy Cross of Davao College</p></div><span className="education-mark">✳</span></article>
                <article className="education-row"><span className="education-step">03</span><div><h3>Senior high school</h3><p>Mapúa Malayan Colleges Mindanao · STEM</p></div><span className="education-mark">✳</span></article>
                <article className="education-row"><span className="education-step">04</span><div><h3>College · Current</h3><p>Holy Cross of Davao College · BS Information Technology</p></div><span className="education-mark current-mark">NOW</span></article>
              </div>
            </section>

          </>
        )}

        {page === 'projects' && (
          <section className="subpage-section project-page">
            <PageIntro number="01" eyebrow="A WORK IN PROGRESS" title={<>Projects &amp; <em>experiments.</em></>} description="A home for the things I build, try, and learn along the way." />
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <DoodleSticker character={project.number === '02' ? 'morty' : 'rick'} className="sticker-project" />
                  <div className="project-card-top"><span>{project.number} / PROJECT</span><span aria-hidden="true">✳</span></div>
                  <p className="eyebrow">{project.category}</p>
                  <h2>{project.name}</h2>
                  <p className="project-description">{project.description}</p>
                  <div className="project-technologies" aria-label={`Technologies used: ${project.technologies.join(', ')}`}>
                    {project.technologies.map((technology) => <span className="technology-chip" key={technology}>{technology}</span>)}
                  </div>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View project on GitHub <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
            <div className="project-coming"><span className="signal-dot" /><p>I have more projects in progress. I&apos;m improving their names and organization before adding them here.</p></div>
            <div className="subpage-footnote"><span>01</span><p>Made while learning. More to come.</p><span>3 PROJECTS</span></div>
          </section>
        )}

        {page === 'certificates' && (
          <section className="subpage-section certificate-page">
            <PageIntro number="02" eyebrow="MILESTONES & MOMENTUM" title={<>Certificates &amp; <em>recognition.</em></>} description="A record of learning, practice, and the milestones worth keeping." />
            <div className="certificate-display">
              <div className="certificate-toolbar"><div><p className="eyebrow">NETWORKING FUNDAMENTALS</p><h2>NetBasic Certificate</h2></div><a className="button button-dark" href={certificatePdf} target="_blank" rel="noreferrer">Open PDF <span aria-hidden="true">↗</span></a></div>
              <iframe className="certificate-pdf" src={certificatePdf} title="NetBasic certificate PDF" />
              <a className="certificate-download" href={certificatePdf} download="NetBasic_Certificate.pdf">Download NetBasic_Certificate.pdf <span aria-hidden="true">↓</span></a>
            </div>
            <div className="subpage-footnote"><span>02</span><p>NetBasic Certificate</p><span>PDF · 1 FILE</span></div>
          </section>
        )}

        {page === 'tour' && (
          <section className="subpage-section tour-page">
            <PageIntro number="03" eyebrow="OUTSIDE THE CLASSROOM" title={<>A field trip to <em>Cebu.</em></>} description="An educational tour, a different view, and plenty to take in." />
            <div className="tour-feature">
              <DoodleSticker character="morty" className="sticker-tour-feature" />
              <img src={cebu1} alt="Our group at the airport before flying to Cebu" />
              <div className="tour-image-shade" />
              <span className="tour-image-label">FIELD NOTES · PHILIPPINES</span>
              <div className="tour-title"><span>THREE DAYS OF LEARNING</span><h2>Cebu,<br /><em>Philippines.</em></h2></div>
              <span className="tour-image-index">DAY 01 — DAY 03</span>
            </div>
            <div className="tour-days">
              {tourDays.map((day) => <TourDay key={day.day} day={day.day} title={day.title} entries={day.entries} />)}
            </div>
            <div className="tour-takeaway"><span className="eyebrow">WHAT I TOOK HOME</span><div><p>“I learned that AI can help us do tasks more easily and quickly.”</p><span>MY BIGGEST TAKEAWAY FROM CEBU</span></div><span className="takeaway-star" aria-hidden="true">✳</span></div>
          </section>
        )}
        <ContactSection copied={copied} onCopy={copyDiscord} />
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-mark" href="#home" onClick={() => navigate('home')}>KC<span>.</span></a>
        <p>Curious today. Building for tomorrow.</p>
        <span>© {currentYear} KHAMIR CARLO BARCENILLA</span>
      </footer>
    </div>
  )
}

function TourDay({ day, title, entries }: { day: string; title: string; entries: { image: string; location: string; title: string; caption: string }[] }) {
  return (
    <section className="tour-day" aria-label={day}>
      <DoodleSticker character={day === 'DAY 02' ? 'morty' : 'rick'} className="sticker-tour-day" />
      <div className="tour-day-heading"><span className="eyebrow">{day}</span><h2>{title}</h2><span className="tour-day-count">{String(entries.length).padStart(2, '0')} STOPS</span></div>
      <div className="tour-photo-grid">
        {entries.map((entry, index) => (
          <figure className="tour-photo-card" key={entry.location}>
            <div className="tour-photo-wrap"><img src={entry.image} alt={`${entry.title} in Cebu`} loading="lazy" /><span className="tour-photo-number">{day.slice(-1)}.{String(index + 1).padStart(2, '0')}</span></div>
            <figcaption><span className="tour-location">{entry.location}</span><h3>{entry.title}</h3><p>{entry.caption}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function PageIntro({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: React.ReactNode; description: string }) {
  return <div className="page-intro"><span className="page-number">{number}</span><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-description">{description}</p></div><DoodleSticker character={number === '02' ? 'morty' : 'rick'} className="page-sticker" /></div>
}

function DoodleSticker({ character, className }: { character: 'rick' | 'morty'; className: string }) {
  const rick = character === 'rick'
  return (
    <svg className={`doodle-sticker ${className}`} viewBox="0 0 72 88" aria-hidden="true" focusable="false">
      <path d="M12 80 15 64l9-7h24l9 7 3 16Z" fill={rick ? '#f7f8f1' : '#f0d84d'} stroke="#10120e" strokeWidth="2.5" strokeLinejoin="round" />
      {rick ? <path d="m24 58 12 9 12-9-3-14H27Z" fill="#a8dce7" stroke="#10120e" strokeWidth="2" /> : null}
      <path d={rick ? 'm23 34-8-6 8-4-4-8 10 3 6-14 7 13 12-4-3 11 9 6-10 5-3 17-19 2-10-12Z' : 'M21 35q-5-10 2-17l8 2 5-8 5 8 9-4 4 12-5 10-4-8-8-3-8 5-8-2Z'} fill={rick ? '#a8dce7' : '#875d48'} stroke="#f3f0e7" strokeWidth="7" strokeLinejoin="round" />
      <path d={rick ? 'm23 34-8-6 8-4-4-8 10 3 6-14 7 13 12-4-3 11 9 6-10 5-3 17-19 2-10-12Z' : 'M21 35q-5-10 2-17l8 2 5-8 5 8 9-4 4 12-5 10-4-8-8-3-8 5-8-2Z'} fill={rick ? '#a8dce7' : '#875d48'} stroke="#10120e" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={rick ? 'M25 34q9-7 19 0l-1 16q-8 8-16 0Z' : 'M23 34q0-15 13-16 14 1 14 16v15q-5 11-15 11-10 0-14-11Z'} fill="#efc3a3" stroke="#10120e" strokeWidth="2.2" />
      <path d={rick ? 'M25 34q5-5 10 0m2 0q5-5 9 0' : 'M27 35q4-3 8 0m4 0q4-3 8 0'} fill="none" stroke="#10120e" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="31" cy="40" rx="2.2" ry="3" fill={rick ? '#10120e' : '#fff'} stroke="#10120e" strokeWidth="1.2" /><ellipse cx="42" cy="40" rx="2.2" ry="3" fill={rick ? '#10120e' : '#fff'} stroke="#10120e" strokeWidth="1.2" />
      <path d="m36 41-2 6 3 1m-5 4q4 3 8 0" fill="none" stroke="#10120e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 72q-4 0-4-4t4-4" fill="none" stroke="#10120e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ContactSection({ copied, onCopy }: { copied: boolean; onCopy: () => void }) {
  const [formStatus, setFormStatus] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSending(true)
    setFormStatus('')
    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())

    try {
      const response = await fetch('https://formsubmit.co/ajax/Khamir.KCB@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _subject: 'New message from your portfolio' }),
      })
      const result = await response.json() as { success?: string | boolean; message?: string }
      if (!response.ok || result.success === false || result.success === 'false') throw new Error(result.message || 'Message could not be sent.')
      form.reset()
      setFormStatus('Thanks! Your message has been sent.')
    } catch {
      setFormStatus('Sorry, your message could not be sent. Please try again in a moment.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-heading"><p className="eyebrow">04 / OPEN CHANNEL</p><h2>Have a good<br /><em>idea?</em></h2><p>Send a signal. I&apos;d love to hear from you.</p><a className="button button-dark" href="#contact">Email me <span aria-hidden="true">↗</span></a></div>
      <DoodleSticker character="rick" className="sticker-contact" />
      <div className="contact-content">
      <form className="contact-form" onSubmit={sendMessage}>
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-honeypot" />
        <label>Your name<input name="name" type="text" autoComplete="name" required maxLength={100} /></label>
        <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Message<textarea name="message" rows={4} required maxLength={5000} /></label>
        <button className="button button-dark" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span></button>
        <p className="form-status" aria-live="polite">{formStatus}</p>
      </form>
      <div className="contact-links">
        <a className="contact-row" href="https://fb.com/khamcarl" target="_blank" rel="noreferrer"><span className="contact-label">FACEBOOK</span><strong>khamcarl</strong><span className="contact-arrow">↗</span></a>
        <button className="contact-row contact-copy" type="button" onClick={onCopy}><span className="contact-label">DISCORD</span><strong>undecidedpanda</strong><span className="contact-arrow">{copied ? 'COPIED' : 'COPY'}</span></button>
        <a className="contact-row" href="#contact"><span className="contact-label">EMAIL</span><strong>Khamir.KCB@gmail.com</strong><span className="contact-arrow">↗</span></a>
        <a className="contact-row" href={githubProfiles} target="_blank" rel="noreferrer"><span className="contact-label">GITHUB</span><strong>Find my profile</strong><span className="contact-arrow">↗</span></a>
      </div>
      </div>
    </section>
  )
}

export default App
