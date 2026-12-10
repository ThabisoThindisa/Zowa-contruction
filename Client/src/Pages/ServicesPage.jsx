import React from "react";
import { Callout } from "../App.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import ServicesGrid from "./Sections/ServicesGrid.jsx";
import BOQ from "./Sections/BOQ.jsx"
import image from '../../images/new-recently-built-highway-brcko-district-bosnia-herzegovina.jpg'


export default function ServicesPage() {

    return (
        <>
            <PageHero
                eyebrow="Service Gallery"
                title={<>From first plan<br />to final handover.</>}
                description="A trusted partner for civil engineering, infrastructure, construction and project delivery across South Africa."
                image={image}
            />
            <section className="services-section services-page-section">
                <div className="page-width">
                    <div className="section-topline">
                        <div><Eyebrow>OUR CAPABILITIES</Eyebrow><h2>Practical expertise.<br /><span>Personal commitment.</span></h2></div>
                        <p className="section-intro">One experienced team, working across the project lifecycle to keep every detail moving in the right direction.</p>
                    </div>
                    <ServicesGrid />
                </div>
            </section>
            <main>
                <section className="boq-section">
                    <BOQ />
                </section>
            </main>
            <section className="process-section page-width">
                <div className="inner-section-heading">
                    <Eyebrow>HOW WE WORK</Eyebrow>
                    <h2>A clear path<br /><span>from day one.</span></h2>
                </div>
                <div className="process-grid">
                    <article><span>01</span><h3>Listen & understand</h3><p>We learn what success means to you, your project and the people it serves.</p></article>
                    <article><span>02</span><h3>Plan with purpose</h3><p>We bring the right expertise together and build a practical plan around your goals.</p></article>
                    <article><span>03</span><h3>Deliver with care</h3><p>Our team stays engaged on the ground through delivery, quality checks and handover.</p></article>
                </div>
            </section>
            <Callout />
        </>
    );
}