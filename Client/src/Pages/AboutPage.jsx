
import React from "react";
import { Callout } from "../App.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import Stats from '../components/Stats.jsx';
import HeaderImage from "../../images/dump-truck-pit-mine.jpg"

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="A GOOD NAME IS BUILT"
                title={<>Built on trust.<br />Built together.</>}
                description="We are Zowa Civil & Infrastructure: a South African team 
                creating lasting value through considered civil engineering and construction."
                image="../../images/dump-truck-pit-mine.jpg"
            />
            <section className="inner-content page-width about-story">
                <div className="inner-section-heading">
                    <Eyebrow>WHO WE ARE</Eyebrow>
                    <h2>Building Infrastructure. Creating Lasting Value.<br /><span>with good people.</span></h2>
                </div>
                <div className="inner-copy">
                    <p className="intro-lead">
                        At ZOWA CIVIL & INFRASTRUCTURE, we are committed to delivering
                        reliable civil construction, infrastructure development
                        and maintenance solutions. We focus on quality workmanship,
                        practical engineering solutions and dependable service that
                        contribute to sustainable infrastructure.
                    </p>
                    <p>
                        ZOWA CIVIL & INFRASTRUCTURE is a civil construction and
                        infrastructure services company focused on providing
                        practical, efficient and cost-effective solutions for
                        construction and maintenance projects.


                    </p>
                    <p>
                        We aim to support clients across various sectors by
                        delivering services that address infrastructure challenges,
                        improve operational efficiency and promote long-term sustainability.
                        Our approach is built on professionalism, attention to detail, safety
                        and a commitment to delivering projects that meet client requirements.
                    </p>
                </div>
            </section>
            <section className="values-section">
                <div className="page-width">
                    <div className="section-topline">
                        <div><Eyebrow>Our Mission and Vision.</Eyebrow><h2>Our Core Services<br /><span>And Our Vision</span></h2></div>
                        <p className="section-intro">To provide dependable civil construction and maintenance services through quality workmanship, effective project management and cost-conscious solutions.</p>
                    </div>
                    <div className="values-grid">
                        <article><span>1. Road Construction and Maintenance</span><h3>Road construction, rehabilitation, repairs and ongoing maintenance to improve road safety and accessibility.</h3><p>We take pride in the details and stay accountable for the quality of our work.</p></article>
                        <article><span>2. Stormwater Management and Drainage</span><h3>Drainage systems, stormwater channels, culverts and water-management infrastructure.</h3><p>Strong outcomes come from listening, communicating and respecting every partner.</p></article>
                        <article><span>3. Civil Construction</span><h3>Think long term</h3><p>Construction and infrastructure development projects delivered with attention to quality and project requirements</p></article>
                        <article><span>4. Bill of Quantities (BOQ) and Cost Estimation</span><h3>Project costing, quantity calculations, material estimates and budgeting support.</h3><p>Project costing, quantity calculations, material estimates and budgeting support.</p></article>
                        <article><span>5. Heavy Machinery and Equipment Requests</span><h3>Supporting heavy machinery and equipment requirements for construction and infrastructure projects</h3><p>We build with the next generation in mind, creating value that lasts.</p></article>
                    </div>
                </div>
            </section>
            <section className="page-width about-stats">
                <Stats />
            </section>
            <Callout />
        </>
    );
}