import React, { useState, useEffect } from "react";
import { GetAllEntry } from "../../Helper/helperFunctions.js"

export default function ProjectGallery({ compact = false }) {

    const [activeFilter, setActiveFilter] = useState("All projects");
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Project categories
    const filters = [
        "Road Construction & Maintenance",
        "Stormwater Management",
        "Water Infrastructure"
    ];

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await GetAllEntry("projects");
                if (!Array.isArray(data)) {
                    throw new Error("The projects response is not a list.");
                }
                setProjects(data);
            } catch (fetchError) {
                setError(fetchError instanceof Error ? fetchError.message : "Unable to load projects.");
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    // Filter projects by category
    const visibleProjects = projects.filter((project) => {
        return (
            activeFilter === "All projects" ||
            project.Category === activeFilter
        );
    });

    return (
        <>
            {loading && <p>Loading projects...</p>}

            {error && <p>{error}</p>}

            {!compact && (
                <div className="project-filters" aria-label="Filter projects">

                    {filters.map((filter) => (
                        <button
                            className={
                                activeFilter === filter
                                    ? "filter-button filter-button--active"
                                    : "filter-button"
                            }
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

            {!loading && !error && (
                <div className={`projects-grid${visibleProjects.length === 1 ? " projects-grid--filtered" : ""}`}>

                    {visibleProjects.map((project) => (
                        <article
                            className="project-card"
                            key={project.ProjectID}
                        >

                            <h3>{project.ProjectName}</h3>

                            <p>{project.ProjectDescription}</p>

                            <p>{project.Category}</p>

                            <p>{project.Location}</p>

                            <p>{project.ProjectStatus}</p>

                            <p>
                                Budget: R
                                {Number(project.Budget).toLocaleString("en-ZA")}
                            </p>

                        </article>
                    ))}

                    {visibleProjects.length === 0 && (
                        <p>No projects found in this category.</p>
                    )}

                </div>
            )}
        </>
    );
}
