import React from "react";
import { Callout } from "../App.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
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

            <main>
                <section className="boq-section">
                    <BOQ />
                </section>
            </main>
            <Callout />
        </>
    );
}