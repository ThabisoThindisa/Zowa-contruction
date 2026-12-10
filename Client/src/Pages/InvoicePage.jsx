import React, { useState } from "react";
import "../css/Invoice.css";
import PageHero from "../components/PageHero.jsx";

export default function InvoicePage() {
    const [form, setForm] = useState({
        clientName: "",
        companyName: "",
        contactNumber: "",
        email: "",
        projectName: "",
        projectLocation: "",
        boqDate: new Date().toISOString().split("T")[0],
        vatRate: 15,
        notes: ""
    });

    const [items, setItems] = useState([
        {
            type: "Plant Hire",
            description: "",
            unit: "Day",
            quantity: 1,
            rate: 0
        }
    ]);

    const updateForm = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const updateItem = (index, field, value) => {
        const updatedItems = [...items];

        updatedItems[index] = {
            ...updatedItems[index],
            [field]: value
        };

        setItems(updatedItems);
    };

    const addItem = () => {
        setItems([
            ...items,
            {
                type: "Plant Hire",
                description: "",
                unit: "Day",
                quantity: 1,
                rate: 0
            }
        ]);
    };

    const removeItem = (index) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const subtotal = items.reduce(
        (total, item) =>
            total + Number(item.quantity) * Number(item.rate),
        0
    );

    const vat = subtotal * (Number(form.vatRate) / 100);
    const grandTotal = subtotal + vat;

    const handleSubmit = async (e) => {
        e.preventDefault();

        const boqData = {
            ...form,
            items,
            subtotal,
            vat,
            grandTotal
        };

        console.log("BOQ Data:", boqData);

        // Connect this data to your Express backend.
        // Example:
        // await fetch("http://localhost:4000/api/boq", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify(boqData)
        // });

        alert("BOQ form prepared successfully!");
    };

    return (
        <>
            <PageHero
                eyebrow="BOQ – Bill of Quantities"
                title={<>Bill of Quantities Management.</>}
                description="Create, manage and review detailed Bills of Quantities for plant hire, equipment hire, maintenance and civil construction services."
                image="contact"
            />
            <div className="boq-container">
                <form onSubmit={handleSubmit}>

                    <div className="boq-header">
                        <h1>ZOWA CIVIL & INFRASTRUCTURE</h1>
                        <h2>Bill of Quantities (BOQ)</h2>
                        <p>Plant Hire & Service Hire</p>
                    </div>

                    <section className="boq-section">
                        <h3>1. Client Information</h3>

                        <div className="boq-grid">
                            <input
                                name="clientName"
                                placeholder="Client Name"
                                value={form.clientName}
                                onChange={updateForm}
                                required
                            />

                            <input
                                name="companyName"
                                placeholder="Company Name"
                                value={form.companyName}
                                onChange={updateForm}
                            />

                            <input
                                name="contactNumber"
                                placeholder="Contact Number"
                                value={form.contactNumber}
                                onChange={updateForm}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={form.email}
                                onChange={updateForm}
                            />

                            <input
                                name="projectName"
                                placeholder="Project Name"
                                value={form.projectName}
                                onChange={updateForm}
                                required
                            />

                            <input
                                name="projectLocation"
                                placeholder="Project Location"
                                value={form.projectLocation}
                                onChange={updateForm}
                                required
                            />

                            <label>
                                BOQ Start Date
                                <input
                                    type="date"
                                    name="boqDate"
                                    value={form.boqDate}
                                    onChange={updateForm}
                                    required
                                />
                            </label>
                            <label>
                                BOQ End Date
                                <input
                                    type="date"
                                    name="boqDate"
                                    value={form.boqDate}
                                    onChange={updateForm}
                                    required
                                />
                            </label>
                        </div>
                    </section>

                    <section className="boq-section">
                        <h3>2. BOQ Items</h3>

                        <div className="boq-table-wrapper">
                            <table className="boq-table" style={{ width: "90%", margin: "1px auto 0", transform: "translateX(-1 cm)" }}>
                                <thead>
                                    <tr>
                                        <th>Hire Type</th>
                                        <th>Description</th>
                                        <th>Unit</th>
                                        <th>Quantity</th>
                                        <th>Rate (R)</th>
                                        <th>Amount (R)</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {items.map((item, index) => {
                                        const amount =
                                            Number(item.quantity) *
                                            Number(item.rate);

                                        return (
                                            <tr key={index}>
                                                <td>
                                                    <select
                                                        value={item.type}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "type",
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option>Plant Hire</option>
                                                        <option>Service Hire</option>
                                                    </select>
                                                </td>

                                                <td>
                                                    <input
                                                        value={item.description}
                                                        placeholder="Description"
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "description",
                                                                e.target.value
                                                            )
                                                        }
                                                        required
                                                    />
                                                </td>

                                                <td>
                                                    <select
                                                        value={item.unit}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "unit",
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option>Day</option>
                                                        <option>Hour</option>
                                                        <option>Week</option>
                                                        <option>Month</option>
                                                        <option>Job</option>
                                                        <option>Unit</option>
                                                        <option>KM</option>
                                                        <option>Load</option>
                                                    </select>
                                                </td>

                                                <td>
                                                    <input
                                                        type="number"
                                                        min="0.01"
                                                        step="0.01"
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "quantity",
                                                                e.target.value
                                                            )
                                                        }
                                                        required
                                                    />
                                                </td>

                                                <td>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        value={item.rate}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "rate",
                                                                e.target.value
                                                            )
                                                        }
                                                        required
                                                    />
                                                </td>

                                                <td>
                                                    R {amount.toFixed(2)}
                                                </td>

                                                <td>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeItem(index)
                                                        }
                                                    >
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <button
                            type="button"
                            className="add-item-btn"
                            onClick={addItem}
                        >
                            + Add BOQ Item
                        </button>
                    </section>

                    <section className="boq-section">
                        <h3>3. Cost Summary</h3>

                        <div className="boq-summary" style={{ marginLeft: "0.5cm" }}>
                            <p>
                                Subtotal:
                                <strong>R {subtotal.toFixed(2)}</strong>
                            </p>

                            <p>
                                VAT Rate:
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={form.vatRate}
                                    name="vatRate"
                                    onChange={updateForm}
                                /> %
                            </p>

                            <p>
                                VAT Amount:
                                <strong>R {vat.toFixed(2)}</strong>
                            </p>

                            <h3>
                                Grand Total:
                                R {grandTotal.toFixed(2)}
                            </h3>
                        </div>
                    </section>

                    <section className="boq-section">
                        <h3>4. Additional Notes</h3>

                        <textarea
                            name="notes"
                            placeholder="Enter additional requirements, hire conditions or project notes..."
                            value={form.notes}
                            onChange={updateForm}
                            rows="4"
                        />
                    </section>

                    <div className="boq-actions">
                        <button type="submit">
                            Generate BOQ
                        </button>
                    </div>

                </form>
            </div>
        </>
    );
}
