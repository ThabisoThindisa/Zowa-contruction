
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../css/ProjectCostGrid.css";

const costOptions = [
    {
        id: 1,
        title: "Create BOQ – Bill of Quantities",
        description: "Create a new Bill of Quantities for your construction project.",
        icon: "📋",
        link: "/Invoices"
    },
    {
        id: 2,
        title: "Cost Calculator",
        description: "Calculate material quantities, labour costs and project expenses.",
        icon: "🧮",
        link: "/boq/calculator"
    },
    {
        id: 3,
        title: "My BOQ – Bill of Quantities",
        description: "View, manage and update your saved Bills of Quantities.",
        icon: "📁",
        link: "/boq/my-boqs"
    },
    {
        id: 4,
        title: "Plant hire",
        description: "We offer access to a range of heavy machinery and construction equipment to support excavation, earthworks, road construction, material handling and site preparation.",
        icon: "🚛",
        link: "/Vehicles"
    },
    {
        id: 5,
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
