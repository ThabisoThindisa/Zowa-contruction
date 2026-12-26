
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
import "../../css/Analytical.css";
import { fetchAllData } from "../../Helper/helperFunctions";

export default function AnalyticalPage() {
    //Variables for the number of Projects per Service Category
    const [serviceNames, setServiceNames] = useState([]);
    const [Graph_Loading, set_GraphLoading] = useState(true);
    const [Graph_Error, set_GraphError] = useState("");
    const yAxisKey = "project_count";

    //Variables for the user queries
    const [AllQueries, setAllQueries] = useState([]);
    const [Query_Loading, set_QLoading] = useState(true);
    const [Q_Error, set_QError] = useState("");



    //Get all services and projects to display graph
    useEffect(() => {
        fetchAllData(
            "services_Names",
            setServiceNames,
            set_GraphLoading,
            set_GraphError
        );
    }, []);

    //Get all services and projects to display graph
    useEffect(() => {
        fetchAllData(
            "Review/Query",
            setAllQueries,
            set_QLoading,
            set_QError
        );
    }, []);

    const renderDisplay = (Entry, message, D_Loading, D_Error) => {
        if (D_Loading) {
            return <p role="status">Loading the {message}...</p>;
        }

        if (D_Error) {
            return <p className="error-message" role="alert">{D_Error}</p>;
        }

        if (Entry.length === 0) {
            return <p>No {message} are available.</p>;
        }

        return null;
    }
    return (
        <>
            <PageHero
                eyebrow="Administration Page"
                title="Project Analytics"
                description="Monitor project performance, service requests and business activities."
                image={ProfileImage}
            />

            {/*      */}
            <h3 className="Bar-label" >Review Queries from the users</h3>
            <section className="grid-container">

                {renderDisplay(AllQueries, "Queries", Query_Loading, Q_Error)}
                {AllQueries.map((Query, index) => (
                    <div key={Query.query_id}>
                        <h3>Query #{index + 1}</h3>
                        <p><strong>From:</strong> {Query.user_name} ({Query.user_email})</p>
                        <p><strong>Subject:</strong> {Query.query_subject}</p>
                        <p><strong>Message:</strong> {Query.query_message}</p>
                        <p><strong>Status:</strong> {Query.query_status}</p>
                        <p><strong>Date:</strong> {Query.created_at ? new Date(Query.created_at).toLocaleString() : "Unknown"}</p>
                        <div className="button-container">

                            <button>
                                Answer Query
                            </button>
                            <button>
                                Delete Query
                            </button>
                        </div>


                    </div>

                ))}

            </section>
            <section style={{ marginTop: "150px", marginLeft: "3cm" }}>
                <div className="analytical-container">

                    <div className="chart-container">

                        <h3 className="Bar-label" >Number of Projects per Service Category</h3>

                        {renderDisplay(serviceNames, "Services", Graph_Loading, Graph_Error)}

                        {!Graph_Loading && !Graph_Error && serviceNames.length > 0 && (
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