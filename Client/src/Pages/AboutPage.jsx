
import React from "react";
import { Callout } from "../App.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import Stats from '../components/Stats.jsx';

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="A GOOD NAME IS BUILT"
                title={<>Built on trust.<br />Built together.</>}
                description="We are Zowa Civil & Infrastructure: a South African team creating lasting value through considered civil engineering and construction."
                image="about"
            />
            <section className="inner-content page-width about-story">
                <div className="inner-section-heading">
                    <Eyebrow>WHO WE ARE</Eyebrow>
                    <h2>Good work starts<br /><span>with good people.</span></h2>
                </div>
                <div className="inner-copy">
                    <p className="intro-lead">
                        We believe the best projects are built on more than concrete and steel.
                        They start with trust, clear communication and a shared sense of purpose.
                    </p>
                    <p>
                        Zowa brings practical expertise and a hands-on approach to every
                        project. We listen first, plan carefully and work alongside clients,
                        partners and communities to make sure the finished work serves people
                        well for years to come.
                    </p>
                    <p>
                        As a proudly South African company, we understand the places where we
                        work and the responsibility that comes with helping them grow.
                    </p>
                </div>
            </section>
            <section className="values-section">
                <div className="page-width">
                    <div className="section-topline">
                        <div><Eyebrow>WHAT WE STAND FOR</Eyebrow><h2>Values that<br /><span>show in the work.</span></h2></div>
                        <p className="section-intro">The way we work matters as much as what we build. These principles guide every decision on site and around the table.</p>
                    </div>
                    <div className="values-grid">
                        <article><span>01</span><h3>Do it properly</h3><p>We take pride in the details and stay accountable for the quality of our work.</p></article>
                        <article><span>02</span><h3>Work together</h3><p>Strong outcomes come from listening, communicating and respecting every partner.</p></article>
                        <article><span>03</span><h3>Think long term</h3><p>We build with the next generation in mind, creating value that lasts.</p></article>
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