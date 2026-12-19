
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../css/ProjectCostGrid.css";
import "../../../images/steel-pipelines-cables-plant.jpg"

const costOptions = [
    {
        id: 1,
        title: "Request Plant Hire & Service Hire",
        description: "Request reliable plant, machinery, and service hire for your construction projects.",
        icon: "🚚",
        link: "/Plant_Invoice"
    },
    {
        id: 2,
        title: "Service Request",
        description: "Provide your project details and requirements to prepare a suitable solution and quotation.",
        icon: "📋",
        link: "/Service_Invoice"
    },
    {
        id: 3,
        title: "My BOQ (Bill of Quantities)",
        description: "View, manage and update your saved Bills of Quantities.",
        icon: "📁",
        link: "/boq/my-boqs"
    },
    {
        id: 4,
        title: "Request BOQ",
        description: "Submit your project details and request a professional cost estimate.",
        icon: "📄",
        link: "/boq/request"
    }
];

export default function ProjectCostGrid() {
    const navigate = useNavigate();

    return (
        <section className="project-cost-section">
            <div className="project-cost-header">
                <span className="section-eyebrow">BOQ MANAGEMENT</span>
                <h2>Manage Your Project Costs</h2>
                <p>
                    Create estimates, calculate project expenses and manage
                    your Bills of Quantities in one place.
                </p>
            </div>

            <div className="project-cost-grid">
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
                        <div className="project-cost-icon">
                            <span>{option.icon}</span>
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
    );
}
