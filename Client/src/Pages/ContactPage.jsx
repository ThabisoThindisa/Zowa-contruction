
import React from "react";
import { ContactForm } from "../App.jsx";
import ArrowIcon from "../components/ArrowIcon.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import "../../images/closeup-office-wired-telephone.jpg"

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="LET'S BUILD SOMETHING"
                title={<>Have a project<br />in mind?</>}
                description="Tell us what you’re working on. We’ll bring the right people to the table and find a way forward together."
                image="../../images/closeup-office-wired-telephone.jpg"
            />
            <section className="contact-section page-width contact-page-section">
                <div className="contact-copy">
                    <Eyebrow>START A CONVERSATION</Eyebrow>
                    <h2>We&apos;re ready<br />to listen.</h2>
                    <p>Share a few details about your project and our team will be in touch. You can also reach us directly by email.</p>
                    <a href="info@zowa.co.za" className="contact-email">hello@civitech.co.za <ArrowIcon diagonal /></a>
                    <div className="contact-detail">
                        <span>OUR APPROACH</span>
                        <p>Every enquiry gets a thoughtful response from a real person on our team.</p>
                    </div>
                </div>
                <ContactForm />
            </section>
        </>
    );
}