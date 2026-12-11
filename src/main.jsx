import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, ArrowUp, ArrowUpRight, BookOpen, CalendarDays, ChevronDown, Clock3,
  FileText, Layers3, Mail, MapPin, Mic2, UsersRound,
} from 'lucide-react'
import '@fontsource-variable/manrope'
import '@fontsource/stix-two-text/latin-400.css'
import { advisory, chairs, keynotes, leadership, organizers, tracks } from './conference-data.js'
import { Contact, DatePlaceholder, ImportantDates, Publications, Venue } from './conference-info.jsx'
import './styles.css'

const asset = import.meta.env.BASE_URL
const portal = 'https://cmt3.research.microsoft.com/RMKMATE2026'

const tabs = [
  { id: 'committees', label: 'Committees', icon: UsersRound, Panel: Committees },
  { id: 'call-for-papers', label: 'Call for Papers', icon: Layers3, Panel: CallForPapers },
  { id: 'keynote', label: 'Keynote', icon: Mic2, Panel: Keynote },
  { id: 'submission', label: 'Submission', icon: FileText, Panel: Submission },
  { id: 'important-dates', label: 'Important Dates', icon: CalendarDays, Panel: ImportantDates },
  { id: 'publications', label: 'Publications', icon: BookOpen, Panel: Publications },
  { id: 'venue', label: 'Venue', icon: MapPin, Panel: Venue },
  { id: 'contact', label: 'Contact', icon: Mail, Panel: Contact },
]

function currentTab() {
  return tabs.find(({ id }) => `#${id}` === window.location.hash)?.id ?? tabs[0].id
}

function App() {
  const [activeTab, setActiveTab] = useState(currentTab)
  const mastheadRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    function syncTab() {
      setActiveTab(currentTab())
    }

    window.addEventListener('popstate', syncTab)
    window.addEventListener('hashchange', syncTab)
    return () => {
      window.removeEventListener('popstate', syncTab)
      window.removeEventListener('hashchange', syncTab)
    }
  }, [])

  function selectTab(id) {
    if (id === activeTab) return

    if (navRef.current.getBoundingClientRect().top < 0) {
      navRef.current.scrollIntoView({ block: 'start' })
    }
    window.history.pushState(null, '', `#${id}`)
    setActiveTab(id)
  }

  function focusTabs(id) {
    navRef.current.scrollIntoView({ block: 'start' })
    document.getElementById(`tab-${id}`).focus({ preventScroll: true })
  }

  function handleTabKey(event, index) {
    const destination = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]

    if (destination === undefined) return

    event.preventDefault()
    const { id } = tabs[destination]
    selectTab(id)
    document.getElementById(`tab-${id}`).focus({ preventScroll: true })
  }

  return (
    <>
      <a className="skip-link" href="#conference" onClick={(event) => {
        event.preventDefault()
        focusTabs(activeTab)
      }}>Skip to conference tabs</a>
      <header className="site-header" ref={mastheadRef} tabIndex={-1}>
        <div className="frame masthead">
          <a className="brand" href="./" aria-label="RMKMATE 2027 home">
            <img src={`${asset}rmk-crest.webp`} alt="" width="42" height="48" />
            <span><strong>RMKMATE</strong><span>IEEE International Conference</span></span>
          </a>
          <a className="action header-action" href="#submission" onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            selectTab('submission')
            focusTabs('submission')
          }}>
            Submit a Paper <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="cover">
        <div className="frame cover-layout">
          <div className="cover-copy">
            <h1>RMKMATE 2027</h1>
            <p>4th international conference on Research Methodologies in Knowledge Management, Artificial Intelligence &amp; Telecommunication Engineering</p>
            <ul className="event-facts" aria-label="Conference date and venue">
              <li><CalendarDays aria-hidden="true" /> <DatePlaceholder /></li>
              <li><MapPin aria-hidden="true" /> <span>R.M.K. Engineering College, Chennai</span></li>
            </ul>
          </div>
          <figure className="cover-image">
            <img src={`${asset}campus.webp`} alt="Main entrance to R.M.K. Engineering College" fetchPriority="high" />
          </figure>
        </div>
      </div>

      <main id="conference" className="conference" tabIndex={-1}>
        <div className="tabs-spacer" ref={navRef} />
        <div className="tabs-bar">
          <div className="frame tabs" role="tablist" aria-label="Conference sections">
            {tabs.map(({ id, label, icon: Icon }, index) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                aria-controls={`panel-${id}`}
                tabIndex={activeTab === id ? 0 : -1}
                onClick={() => selectTab(id)}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {tabs.map(({ id, Panel }) => (
          <div
            key={id}
            id={`panel-${id}`}
            className="frame page-panel"
            role="tabpanel"
            aria-labelledby={`tab-${id}`}
            tabIndex={0}
            hidden={activeTab !== id}
          >
            <Panel active={activeTab === id} />
          </div>
        ))}
      </main>

      <footer className="footer">
        <div className="frame footer-layout">
          <div><strong>RMKMATE 2027</strong><p>R.M.K. Engineering College, Chennai</p></div>
          <div className="footer-links">
            <a href="mailto:rmkmate@rmkec.ac.in">rmkmate@rmkec.ac.in</a>
            <button type="button" onClick={() => {
              window.scrollTo(0, 0)
              mastheadRef.current.focus({ preventScroll: true })
            }}>
              Back to top <ArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}

function Member({ person, eager = false }) {
  return (
    <li className="member">
      <img src={`${asset}portraits/${person.portrait}`} alt="" width="86" height="86" loading={eager ? 'eager' : 'lazy'} />
      <div>
        {person.title && <p className="member-role">{person.title}</p>}
        <p className="member-name">{person.name}</p>
        <p className={person.title ? 'member-detail' : 'member-role'}>{person.role}</p>
        {(person.intro || person.degree) && <p className="member-detail">{person.intro || person.degree}</p>}
      </div>
    </li>
  )
}

function Disclosure({ title, count, children }) {
  return (
    <details className="disclosure">
      <summary>
        <span>{title}</span>
        <small>{count} members</small>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="disclosure-content">{children}</div>
    </details>
  )
}

function Committees() {
  const [filter, setFilter] = useState('All')
  const roles = ['All', 'Chief Patron', 'Patron', 'Advisor']
  const listed = filter === 'All' ? leadership : leadership.filter((person) => person.role === filter)

  return (
    <>
      <div className="panel-heading">
        <h2>Conference Committees</h2>
      </div>
      <section aria-labelledby="leadership-title">
        <div className="roster-heading">
          <h3 id="leadership-title">Leadership &amp; Advisory Team</h3>
          <div className="filters" role="group" aria-label="Filter leadership by role">
            {roles.map((role) => (
              <button type="button" key={role} aria-pressed={filter === role} onClick={() => setFilter(role)}>
                {role}
              </button>
            ))}
          </div>
        </div>
        <p className="visually-hidden" role="status">{listed.length} leadership members shown</p>
        <ul className="member-list leadership-list" aria-label="Leadership members">
          {listed.map((person, index) => <Member key={person.name} person={person} eager={index < 3} />)}
        </ul>
      </section>

      <section className="panel-section" aria-labelledby="chairs-title">
        <h3 id="chairs-title">Convener &amp; Chairs</h3>
        <ul className="member-list chair-list">
          {chairs.map((person) => <Member key={person.name} person={person} />)}
        </ul>
      </section>

      <section className="panel-section committee-disclosures" aria-labelledby="more-committees">
        <h3 id="more-committees">Organizing &amp; Advisory Committees</h3>
        <Disclosure title="Organizing Committee" count={organizers.length}>
          <ul className="member-list">
            {organizers.map((person) => <Member key={person.name} person={person} />)}
          </ul>
        </Disclosure>
        {Object.entries(advisory).map(([name, members]) => (
          <Disclosure key={name} title={name} count={members.length}>
            <ul className="advisory-list body-list">
              {members.map((member) => <li key={member}>{member}</li>)}
            </ul>
          </Disclosure>
        ))}
      </section>
    </>
  )
}

function CallForPapers() {
  return (
    <>
      <div className="panel-heading">
        <h2>Call for Papers</h2>
        <p>Conference tracks</p>
      </div>
      <div className="track-list">
        {tracks.map(({ title, topics }) => (
          <section className="track" key={title}>
            <h3>{title}</h3>
            <ul className="body-list">
              {topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

function Keynote() {
  return (
    <>
      <div className="panel-heading"><h2>Keynote Speakers</h2></div>
      <section className="lineup-status" aria-labelledby="lineup-2027">
        <Clock3 aria-hidden="true" />
        <div>
          <h3 id="lineup-2027">RMKMATE 2027</h3>
          <p>The 2027 keynote lineup will be announced soon.</p>
        </div>
      </section>
      {[2026, 2025, 2023].map((year) => (
        <section className="panel-section" key={year} aria-labelledby={`lineup-${year}`}>
          <h3 id={`lineup-${year}`}>RMKMATE {year}</h3>
          <ul className="speaker-list">
            {keynotes[year].map((person) => (
              <li key={person.name} className="speaker">
                <img src={`${asset}portraits/${person.portrait}`} alt="" width="144" height="162" loading="lazy" />
                <div>
                  <p className="speaker-name">{person.name}</p>
                  <p className="member-role">{person.role}</p>
                  <p>{person.affiliation}</p>
                  {person.bio && <p className="speaker-bio">{person.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

function PortalLink({ children, className }) {
  return (
    <a className={`action ${className ?? ''}`} href={portal} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

const deadlines = [
  'Full Paper Submission Deadline',
  'Notification of Acceptance',
  'Last Date for Registration',
]

const fees = [
  ['Indian Delegates', 'INR 9,000', 'INR 10,000'],
  ['Foreign Delegates', 'USD 150', 'USD 175'],
]

const authorLinks = [
  ['IEEE Author Ethics', 'https://conferences.ieeeauthorcenter.ieee.org/author-ethics/ethical-requirements'],
  ['IEEE Plagiarism Policy', 'https://www.ieee.org/publications/rights/plagiarism/plagiarism.html'],
  ['IEEE Double Submission Policy', 'https://www.ieee.org/publications/rights/multi-sub-guidelines-intro.html'],
  ['IEEE Paper Template', 'https://www.ieee.org/conferences/publishing/templates.html'],
]

function Submission() {
  return (
    <>
      <div className="panel-heading submission-heading">
        <h2>Manuscript Submission</h2>
        <p className="submission-lead">Submit your original research contributions</p>
        <p>RMKMATE invites Academicians, Researchers, Industrialists and Students to submit their novel, previously unpublished and high-quality research papers. All submissions will be double-blind peer reviewed and evaluated based on research novelty, correctness, technical contribution and clarity.</p>
      </div>

      <section aria-labelledby="dates-title">
        <h3 id="dates-title">Important Dates</h3>
        <dl className="deadline-list">
          {deadlines.map((label) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><DatePlaceholder /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel-section submit-panel" aria-labelledby="submit-title">
        <div>
          <h3 id="submit-title">Submit Your Paper</h3>
          <p>All submissions are handled through the Microsoft CMT portal for managing the peer-review process.</p>
        </div>
        <PortalLink className="portal-action">Submit via Microsoft CMT</PortalLink>
      </section>

      <section className="panel-section" aria-labelledby="fees-title">
        <h3 id="fees-title">Registration Fee</h3>
        <div className="fee-list">
          {fees.map(([group, ieee, standard]) => (
            <div key={group}>
              <h4>{group}</h4>
              <dl>
                <div><dt>IEEE Member</dt><dd>{ieee}</dd></div>
                <div><dt>Non-IEEE Member</dt><dd>{standard}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      <div className="panel-section policy-list">
        <section aria-labelledby="general-title">
          <h3 id="general-title">General Information</h3>
          <ul className="body-list">
            <li>Maximum paper length: 5 pages</li>
            <li>Format strictly as per conference template</li>
            <li>All papers must be in English</li>
            <li>Peer reviewed by experts based on significance, novelty and clarity</li>
            <li>Final submission only after acceptance and registration</li>
          </ul>
        </section>
        <section aria-labelledby="plagiarism-title">
          <h3 id="plagiarism-title">Plagiarism Policy</h3>
          <ul className="body-list">
            <li>Plagiarism check mandatory before submission</li>
            <li>Similarity index must not exceed 5%</li>
            <li>Proper citation required for all borrowed materials</li>
            <li>Copyright permission must be obtained where necessary</li>
          </ul>
        </section>
      </div>

      <section className="panel-section" aria-labelledby="ethics-title">
        <h3 id="ethics-title">Author Ethics</h3>
        <ul className="author-links">
          {authorLinks.map(([label, url]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
