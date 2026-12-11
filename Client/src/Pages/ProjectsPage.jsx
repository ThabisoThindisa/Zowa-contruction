import React from "react";
import { Callout } from "../App.jsx";
import ProjectGallery from './Sections/ProjectGallery.jsx';
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import Stats from '../components/Stats.jsx';
import ProjectImage from "../../images/steel-pipelines-cables-plant.jpg"

export default function ProjectsPage() {
    return (
        <>
            <PageHero
                eyebrow="SELECTED WORK"
                title={<>Good plans.<br />Grounded results.</>}
                description="A selection of the places and infrastructure our teams are proud to help bring to life."
                image={ProjectImage}
            />
            <section className="projects-section page-width projects-page-section">
                <div className="section-topline projects-heading">
                    <div><Eyebrow>OUR PROJECTS</Eyebrow><h2>Made real.<br /><span>Made to last.</span></h2></div>
                    <p className="section-intro">From essential infrastructure to places where people live and work, every project reflects our commitment to doing the job right.</p>
                </div>
                <ProjectGallery />
                <p className="projects-disclaimer">Project examples shown for illustrative purposes.</p>
            </section>
            <Callout />
        </>
    );
}