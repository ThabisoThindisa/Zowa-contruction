import React from "react";
import { useNavigate } from "react-router-dom";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import HireImage from "../../images/Header images/close-up-seeder-attached-tractor-field.jpg"
import "../css/ProjectCostGrid.css"

const costOptions = [
    {
        id: 1,
        title: "Excavators",
        description: "Suitable for excavation, trenching, earthmoving, foundation preparation and drainage installation",
        link: "/services",
        image: '../../images/yellow-excavator-digging-ore-rich-rock-open-pit-mine.jpg'
    },
    {
        id: 2,
        title: "TLBs",
        description: "Versatile equipment for digging, loading, trenching, backfilling and general construction work.",
        link: "/services",
        image: '../../images/heavy-excavator-digging-day-light.jpg'
    },
    {
        id: 3,
        title: "Bulldozers",
        description: "Used for land clearing, soil pushing, ground preparation and large-scale earthworks.",
        // Image: "../../images/Plant/Bulldozer.png"
        image: '../../images/heavy-excavator-digging-day-light.jpg'
    },
    {
        id: 4,
        title: "Graders",
        description: "Designed for road levelling, surface preparation, grading and road maintenance.",
        link: "/services",
        Image: ""
    },
    {
        id: 4,
        title: "Rollers and Compactors",
        description: "Used for soil compaction, road construction and preparing stable surfaces.",

        link: "/Vehicles"
    },
    {
        id: 5,
        title: "Dump trucks",
        description: "Suitable for transporting soil, gravel, sand, rubble and other construction materials.",
        link: "/services",
        Image: ""
    }
];

//////
export default function PlantHirePage() {
    const navigate = useNavigate();
    return (
        <>
            <PageHero
                eyebrow="PLANT AND MACHINERY HIRE"
                title={<>Reliable Plant Hire Solutions <br />for Every Project.</>}
                description="Reliable Plant Hire Solutions for Every Project."
                image={HireImage}
            />

            <section className="project-cost-section" style={{ marginLeft: "2cm", marginTop: "10cm" }}>
                <div className="project-cost-header">
                    <span className="section-eyebrow">PLANT AND MACHINERY HIRE</span>
                    <h2>The Right Equipment for Your Project</h2>
                    <p>
                        At ZOWA CIVIL & INFRASTRUCTURE, we understand that having
                        the right machinery is essential for successful
                        project delivery. We provide plant and equipment hire
                        solutions to support projects of different sizes
                        and requirements.
                    </p>
                </div>


                <div className="project-cost-grid" >
                    {costOptions.map((option) => (
                        <article
                            className="project-cost-card"
                            key={option.id}
                            onClick={() => navigate(option.link)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    navigate(option.link);
                                }
                            }}
                        >
                            {/* Service Image */}
                            <div className="project-cost-image">
                                <img
                                    src={option.image}
                                    alt={option.title}
                                />
                            </div>

                            <div className="project-cost-content">
                                <h3>{option.title}</h3>
                                <p>{option.description}</p>
                            </div>

                            <div className="project-cost-link">
                                <span>Explore service</span>
                                <span>→</span>
                            </div>
                        </article>
                    ))}
                </div>

            </section>

        </>
    );
}