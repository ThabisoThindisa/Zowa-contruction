import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { GetAllEntry } from "../Helper/helperFunctions.js"
import HireImage from "../../images/Header images/close-up-seeder-attached-tractor-field.jpg"
import "../css/ProjectCostGrid.css"

export default function PlantHirePage() {
    const navigate = useNavigate();
    const [allVehicles, setAllVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setLoading(true);
                setError("");
                const vehicleData = await GetAllEntry("vehicles");
                if (!Array.isArray(vehicleData)) {
                    throw new Error("Vehicles response was not a list.");
                }
                setAllVehicles(vehicleData);
            } catch (fetchError) {
                console.error("Error fetching vehicles:", fetchError);
                setError(fetchError.message || "Failed to retrieve vehicles.");
            } finally {
                setLoading(false);
            }
        };

        fetchVehicles();
    }, []);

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


                {loading && <p role="status">Loading vehicles...</p>}
                {error && <p className="error-message" role="alert">{error}</p>}
                {!loading && !error && allVehicles.length === 0 && (
                    <p>No vehicles are currently available.</p>
                )}


                {!loading && !error && allVehicles.length > 0 && (
                    <div className="project-cost-grid">
                        {allVehicles.map((option) => (
                            <article
                                className="project-cost-card"
                                key={option.VehicleID}
                                //onClick={() => navigate(option.link)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        navigate("/");
                                    }
                                }}
                            >

                                <div className="project-cost-image">
                                    <img
                                        src={option.VehicleImage}
                                        alt={option.VehicleName}
                                    />
                                </div>

                                <div className="project-cost-content">
                                    <h3>{option.VehicleName}</h3>
                                    <p>{option.VehicleDescription}</p>
                                </div>

                                <div className="project-cost-link">
                                    <span>Explore service</span>
                                    <span>→</span>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

            </section>

        </>
    );
}