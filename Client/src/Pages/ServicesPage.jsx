import React from "react";
import { Callout } from "../App.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import ServicesGrid from "./Sections/ServicesGrid.jsx";
import BOQ from "./Sections/BOQ.jsx"
import image from '../../images/Header images/new-recently-built-highway-brcko-district-bosnia-herzegovina.jpg'


export default function ServicesPage() {

    return (
        <>
            <PageHero
                eyebrow="Our Services"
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
            <Callout />
        </>
    );
}