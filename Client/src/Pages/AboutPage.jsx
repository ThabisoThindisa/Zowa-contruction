
import React from "react";
import { Callout } from "../App.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import HeaderImage from "../../images/Header images/dump-truck-pit-mine.jpg";
import { Link, useNavigate } from "react-router-dom";
import "../css/about.css";

export default function AboutPage() {
    const navigate = useNavigate();
    return (
        <>
            <PageHero
                eyebrow="About us"
                title={<>Built on trust.<br />Built together.</>}
                description="We are Zowa Civil & Infrastructure: a South African team 
                creating lasting value through considered civil engineering and construction."
                image={HeaderImage}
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
                        <div><Eyebrow>Our Mission and Vision.</Eyebrow><h2>Our core services<br /><span>And our vision</span></h2></div>
                        <p className="section-intro">To provide dependable civil construction and maintenance services through quality workmanship, effective project management and cost-conscious solutions.</p>
                    </div>

                    <div className="Aboutinfo-section">
                        <div className="Aboutinfo-card">
                            <div className="info-icon">🏢</div>
                            <h3>1. Road Construction and Maintenance</h3>
                            <p>
                                Road construction, rehabilitation, repairs and ongoing maintenance to improve road safety and accessibility.
                                We take pride in the details and stay accountable for the quality of our work.
                            </p>
                        </div>

                        <div className="Aboutinfo-card">
                            <div className="Aboutinfo-icon">🚰</div>
                            <h3>2. Stormwater Management and Drainage</h3>
                            <p>
                                Drainage systems, stormwater channels, culverts and water-management
                                infrastructure.Strong outcomes come from listening, communicating
                                and respecting every partner.
                            </p>

                        </div>

                        <div className="Aboutinfo-card">
                            <div className="info-icon">👷🏽‍♂️</div>
                            <h3>3. Civil Construction</h3>
                            <p>
                                Think long term Construction and infrastructure development
                                projects delivered with attention to quality and project
                                requirements.
                            </p>
                        </div>

                        <div className="Aboutinfo-card">
                            <div className="info-icon">🪙</div>
                            <h3>4. Bill of Quantities (BOQ) and Cost Estimation</h3>
                            <p>
                                Project costing, quantity calculations, material estimates
                                and budgeting support. Project costing, quantity calculations,
                                material estimates and budgeting support.
                            </p>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}