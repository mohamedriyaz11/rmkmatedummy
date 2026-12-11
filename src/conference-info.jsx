import React from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { chairs } from './conference-data.js'

const archivePortal = 'https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2FRMKMATE2023'
const ieeeListing = 'https://conferences.ieee.org/conferences_events/conferences/search?q=rmkmate&virtualflag=B&virtualConfReadOnly=N'
const ieeeProceedings = 'https://ieeexplore.ieee.org/xpl/conhome/10368386/proceeding'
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

export function DatePlaceholder() {
  return <><span aria-hidden="true">-</span><span className="visually-hidden">Date unavailable</span></>
}

export function ImportantDates() {
  return (
    <>
      <div className="panel-heading">
        <h2>Important Dates</h2>
        <p>RMKMATE 2023 archive</p>
      </div>
      <div className="dates-layout">
        <dl className="archive-dates" aria-label="RMKMATE 2023 deadlines">
          <div><dt>Paper Submission Closes on</dt><dd><DatePlaceholder /></dd></div>
          <div><dt>Camera Ready Paper</dt><dd><DatePlaceholder /></dd></div>
          <div><dt>Notification of Acceptance</dt><dd><DatePlaceholder /></dd></div>
          <div><dt>Registration</dt><dd className="registration-closed">Closed</dd></div>
        </dl>
        <section className="info-card" aria-labelledby="archive-portal-title">
          <h3 id="archive-portal-title">Submission Link</h3>
          <ExternalLink href={archivePortal}>Microsoft CMT · RMKMATE 2023</ExternalLink>
        </section>
      </div>
    </>
  )
}

export function Publications() {
  return (
    <>
      <div className="panel-heading">
        <h2>Publications</h2>
        <p>RMKMATE 2023 archive</p>
      </div>
      <section className="info-card publication-card" aria-labelledby="ieee-xplore-title">
        <h3 id="ieee-xplore-title">IEEE Xplore</h3>
        <p>All the registered and presented papers will be recommended for publication in the IEEE Digital Library and will be indexed in Scopus.</p>
        <div className="publication-links">
          <ExternalLink href={ieeeProceedings}>View 2023 Proceedings</ExternalLink>
          <a href={ieeeListing} target="_blank" rel="noopener noreferrer">Original IEEE Approval Link</a>
        </div>
      </section>
    </>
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
          <p>{contactChair.title} · RMKMATE 2027</p>
          <a className="action" href="mailto:rmkmate@rmkec.ac.in">
            <Mail aria-hidden="true" /> rmkmate@rmkec.ac.in
          </a>
        </div>
      </section>
    </>
  )
}
