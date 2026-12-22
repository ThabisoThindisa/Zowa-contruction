
import React, { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Label
} from "recharts";

import PageHero from "../../components/PageHero";
import ProfileImage from "../../../images/Header images/black-businessman-using-computer-laptop.jpg";
import "../../css/ProjectCostGrid.css";
import { GetAllEntries, getEntryById } from "../../Helper/helperFunctions"
import { MarginLeft } from "lucide-react";

export default function AnalyticalPage() {

    const [serviceNames, setServiceNames] = useState([]);
    const [number, setNumber] = useState([]);
    const [Loading, setLoading] = useState(true);
    const [Error, setError] = useState("");
    const yAxisKey = "project_count";

    useEffect(() => {

        const getServiceNames = async () => {
            try {
                setLoading(true);
                setError("");
                const ServiceData = await GetAllEntries("services_Names");
                if (!Array.isArray(ServiceData)) {
                    throw new Error("services response was not a list.");
                }
                setServiceNames(ServiceData);
            } catch (fetchError) {
                console.error("Error fetching services:", fetchError);
                setError(fetchError.message || "Failed to retrieve services.");
            } finally {
                setLoading(false);
            }
        };

        getServiceNames();
    }, []);


    useEffect(() => {

        const getServiceNames = async () => {
            try {
                setLoading(true);
                setError("");
                const ServiceData = await GetAllEntries("services_Names");
                if (!Array.isArray(ServiceData)) {
                    throw new Error("services response was not a list.");
                }
                setServiceNames(ServiceData);
            } catch (fetchError) {
                console.error("Error fetching services:", fetchError);
                setError(fetchError.message || "Failed to retrieve services.");
            } finally {
                setLoading(false);
            }
        };

        getServiceNames();
    }, []);

    const renderServiceState = () => {
        if (Loading) {
            return <p role="status">Loading services...</p>;
        }

        if (Error) {
            return <p className="error-message" role="alert">{Error}</p>;
        }

        if (serviceNames.length === 0) {
            return <p>No services are available.</p>;
        }

        return null;
    };

    return (
        <>
            <PageHero
                eyebrow="Administration Page"
                title="Project Analytics"
                description="Monitor project performance, service requests and business activities."
                image={ProfileImage}
            />
            <section style={{ marginTop: "150px", marginLeft: "3cm" }}>
                <div className="analytical-container">

                    <div className="chart-container">

                        <h3 style={{
                            fontFamily: "Arial, sans-serif",
                            fontSize: "34px",
                            fontWeight: "600",
                            color: "#062914"
                        }}>Number of Projects per Service Category</h3>

                        {renderServiceState()}

                        {!Loading && !Error && serviceNames.length > 0 && (
                            <div style={{ width: "83%", height: "650px", marginBottom: "150px" }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={serviceNames}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="Category" />
                                        <YAxis allowDecimals={false} />

                                        <Bar
                                            dataKey={yAxisKey}
                                            fill="#245c3b"
                                            name="Services Category"
                                            radius={[5, 5, 0, 0]} />
                                        <Tooltip />
                                        <Legend />

                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        )}

                    </div>

                </div>
            </section >
        </>
    )
};