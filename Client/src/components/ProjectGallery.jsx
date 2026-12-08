import React, { useState } from "react";
import ArrowIcon from "./ArrowIcon.jsx";
import { projects } from "./siteData.js";

export default function ProjectGallery({ compact = false }) {
    const [activeFilter, setActiveFilter] = useState("All projects");
    const filters = ["All projects", "Infrastructure", "Commercial", "Residential"];
    const filteredProjects = activeFilter === "All projects"
        ? projects
        : projects.filter((project) => project.type === activeFilter);
    const visibleProjects = compact ? filteredProjects.slice(0, 2) : filteredProjects;

    return (
        <>
            {!compact && (
                <div className="project-filters" aria-label="Filter projects">
                    {filters.map((filter) => (
                        <button
                            className={activeFilter === filter ? "filter-button filter-button--active" : "filter-button"}
                            key={filter}
                            type="button"
                            aria-pressed={activeFilter === filter}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            )}
            <div className={`projects-grid${visibleProjects.length === 1 ? " projects-grid--filtered" : ""}`}>
                {visibleProjects.map((project) => (
                    <article className={`project-card project-card--${project.size}`} key={project.name}>
                        <img src={project.image} alt={`${project.name}, ${project.type} project`} loading="lazy" />
                        <div className="project-overlay" />
                        <div className="project-category">{project.type}</div>
                        <div className="project-info">
                            <div>
                                <h3>{project.name}</h3>
                                <p>{project.location}</p>
                            </div>
                            <span className="project-arrow"><ArrowIcon diagonal /></span>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}