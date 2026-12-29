import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { chairs, conferenceName } from './conference-data.js'

const deadlines = {
  submission: { label: 'Full Paper Submission Deadline', date: '28-05-2027', isoDate: '2027-05-28' },
  acceptance: { label: 'Notification of Acceptance', date: '25-07-2027', isoDate: '2027-07-25' },
  registration: { label: 'Last Date for Registration', date: '02-08-2027', isoDate: '2027-08-02' },
}

const archivePortal = 'https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2FRMKMATE2023'
const mapLink = 'https://www.google.com/maps/search/?api=1&query=R.M.K.+Engineering+College+Kavaraipettai'
const mapEmbed = 'https://maps.google.com/maps?output=embed&q=R.M.K.+Engineering+College%2C+Kavaraipettai%2C+Tamil+Nadu&z=14'
const contactChair = chairs.find(({ name }) => name === 'Dr. S. Neelakandan')

function ExternalLink({ href, children }) {
  return (
    <a className="action" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

function DatePlaceholder() {
  return <><span aria-hidden="true">-</span><span className="visually-hidden">Date unavailable</span></>
}

const cameraReady = { label: 'Camera Ready Paper', date: '20-07-2027', isoDate: '2027-07-20' }
const dayMs = 86_400_000
const indiaOffsetMs = 330 * 60_000

function conferenceDay() {
  return Math.floor((Date.now() + indiaOffsetMs) / dayMs)
}

function remainingTime(isoDate, today) {
  const days = Date.parse(isoDate) / dayMs - today
  if (days < 0) return 'Date passed'
  if (days === 0) return 'Today'
  return days === 1 ? '1 day left' : `${days} days left`
}

function DeadlineRow({ deadline, label = deadline.label, today }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <time dateTime={deadline.isoDate}>{deadline.date}</time>
        {today != null && <small>{remainingTime(deadline.isoDate, today)}</small>}
      </dd>
    </div>
  )
}

export function DeadlineList() {
  return (
    <dl className="deadline-list">
      {Object.values(deadlines).map((deadline) => (
        <DeadlineRow key={deadline.label} deadline={deadline} />
      ))}
    </dl>
  )
}

export function ImportantDates() {
  const [today, setToday] = useState(conferenceDay)
  useEffect(() => {
    const midnight = (today + 1) * dayMs - indiaOffsetMs
    const timer = setTimeout(() => setToday(conferenceDay()), midnight - Date.now())
    return () => clearTimeout(timer)
  }, [today])

  return (
    <>
      <div className="panel-heading">
        <h2>Important Dates</h2>
        <p>{conferenceName}</p>
      </div>
      <div className="dates-layout">
        <dl className="archive-dates" aria-label={`${conferenceName} deadlines`}>
          <DeadlineRow today={today} deadline={deadlines.submission} label="Paper Submission Closes on" />
          <DeadlineRow today={today} deadline={cameraReady} />
          <DeadlineRow today={today} deadline={deadlines.acceptance} />
          <DeadlineRow today={today} deadline={deadlines.registration} label="Registration" />
        </dl>
        <section className="info-card" aria-labelledby="archive-portal-title">
          <h3 id="archive-portal-title">Submission Link</h3>
          <ExternalLink href={archivePortal}>Microsoft CMT · RMKMATE 2023 archive</ExternalLink>
        </section>
      </div>
    </>
  )
}

export function Publications() {
  return (
    <div className="panel-heading">
      <h2>Publications</h2>
      <p>will be updated soon</p>
    </div>
  )
}

export function Venue({ active }) {
  return (
    <>
      <div className="panel-heading"><h2>Venue</h2></div>
      <section className="venue-layout" aria-labelledby="venue-name">
        <div className="info-card venue-address">
          <h3 id="venue-name">R.M.K. Engineering College</h3>
          <address>
            RSM Nagar, Gummidipoondi Taluk<br />
            Kavaraipettai<br />
            Tamil Nadu 601206
          </address>
          <ExternalLink href={mapLink}>Open in Maps</ExternalLink>
        </div>
        {active && (
          <iframe
            className="venue-map"
            title="Map of R.M.K. Engineering College in Kavaraipettai"
            src={mapEmbed}
            loading="lazy"
            allowFullScreen
          />
        )}
      </section>
    </>
  )
}

export function Contact() {
  return (
    <>
      <div className="panel-heading"><h2>Contact</h2></div>
      <section className="info-card contact-card" aria-labelledby="contact-name">
        <img
          src={`${import.meta.env.BASE_URL}portraits/${contactChair.portrait}`}
          alt={`Portrait of ${contactChair.name}`}
          width="176"
          height="176"
          loading="lazy"
        />
        <div>
          <h3 id="contact-name">{contactChair.name}</h3>
          <p>{contactChair.title} · {conferenceName}</p>
          <a className="action" href="mailto:rmkmate@rmkec.ac.in">
            <Mail aria-hidden="true" /> rmkmate@rmkec.ac.in
          </a>
        </div>
      </section>
    </>
  )
}
