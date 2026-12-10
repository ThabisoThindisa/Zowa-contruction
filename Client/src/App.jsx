import React, { useState } from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "./components/ArrowIcon.jsx";
import { Eyebrow } from "./components/PageHero.jsx";
import ProjectGallery from "./Pages/Sections/ProjectGallery.jsx"
import ServicesGrid from "./Pages/Sections/ServicesGrid.jsx";
import Stats from "./components/Stats.jsx";

export function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-content page-width">
          <Eyebrow light>BUILT ON TRUST. BUILT TO LAST.</Eyebrow>
          <h1>Grounded in<br />good work.</h1>
          <p>
            We build the infrastructure and spaces that move South Africa forward.
            Thoughtfully planned. Properly built. Made to last.
          </p>
          <div className="hero-actions">
            <Link className="button button--accent" to="/projects">Explore our work <ArrowIcon /></Link>
            <Link className="text-link text-link--light" to="/about">Get to know us <ArrowIcon /></Link>
          </div>
        </div>
        <a className="scroll-cue" href="#home-intro">
          <span className="scroll-cue-line" />
          SCROLL TO EXPLORE
        </a>
        <div className="hero-note">
          <span>01 / 03</span>
          <span>Built for the way forward</span>
        </div>
      </section>

      <section className="intro-section page-width" id="home-intro">
        <div className="intro-heading">
          <Eyebrow>WHO WE ARE</Eyebrow>
          <h2>Solid foundations.<br /><span>Stronger futures.</span></h2>
        </div>
        <div className="intro-copy">
          <p className="intro-lead">
            We&apos;re a proudly South African construction and civil engineering
            company with a simple belief: good work should stand the test of time.
          </p>
          <p>
            From roads and infrastructure to places people call home, we bring
            expertise, care and accountability to every job.
          </p>
          <Link className="text-link" to="/about">More about Zowa <ArrowIcon /></Link>
        </div>
        <Stats />
      </section>

      <section className="services-section">
        <div className="page-width">
          <div className="section-topline">
            <div>
              <Eyebrow>WHAT WE DO</Eyebrow>
              <h2>Built around<br /><span>what matters.</span></h2>
            </div>
            <div className="section-aside">
              <p className="section-intro">
                The right people, the right plan, and a hands-on approach from the
                first conversation to the final handover.
              </p>
              <Link className="text-link text-link--light" to="/services">Explore our services <ArrowIcon /></Link>
            </div>
          </div>
          <ServicesGrid compact />
        </div>
      </section>

      <section className="projects-section page-width">
        <div className="section-topline projects-heading">
          <div>
            <Eyebrow>SELECTED WORK</Eyebrow>
            <h2>Made real.<br /><span>Made to last.</span></h2>
          </div>
          <div className="section-aside">
            <p className="section-intro">
              Every project is a promise kept. Here&apos;s a look at the places and
              infrastructure we&apos;re proud to put our name to.
            </p>
            <Link className="text-link" to="/projects">View all projects <ArrowIcon /></Link>
          </div>
        </div>
        <ProjectGallery compact />
      </section>

      <Callout />
    </>
  );
}


export function ContactForm() {
  const [formSent, setFormSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:hello@civitech.co.za?subject=${subject}&body=${body}`;
    setFormSent(true);
  }

  if (formSent) {
    return (
      <div className="form-success" role="status">
        <span className="success-mark">✓</span>
        <h3>Your email app should open.</h3>
        <p>Your enquiry is ready to send. If it didn&apos;t open, email us directly using the link below.</p>
        <a className="text-link" href="mailto:hello@civitech.co.za">Email us directly <ArrowIcon /></a>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Your name<input name="name" type="text" placeholder="How should we address you?" required /></label>
      <label>Email address<input name="email" type="email" placeholder="you@company.com" required /></label>
      <label>Tell us about your project<textarea name="message" rows="3" placeholder="A few details to get us started..." required /></label>
      <button className="button button--dark" type="submit">Send an enquiry <ArrowIcon /></button>
      <span className="form-note">We&apos;ll only use your details to get back to you.</span>
    </form>
  );
}

export function Callout() {
  return (
    <section className="callout-section">
      <div className="page-width callout-content">
        <div>
          <Eyebrow light>LET'S BUILD SOMETHING</Eyebrow>
          <h2>Have a project in mind?</h2>
          <p>Let&apos;s talk about what we can make possible together.</p>
        </div>
        <Link className="button button--accent" to="/contact">Talk to our team <ArrowIcon /></Link>
      </div>
    </section>
  );
}

