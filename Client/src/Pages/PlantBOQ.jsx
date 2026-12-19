
import React, { useState } from "react";
import "../css/Invoice.css";

import PageHero from "../components/PageHero.jsx";
import BOQImage from "../../images/Header images/asian-woman-working-through-paperwork.jpg";

// Import BOQ sections
import InvoiceForm from "./Sections/invoices/InvoiceForm.jsx";
import BOQItemsTable from "./Sections/invoices/BOQItemsTable.jsx";
import BOQSummary from "./Sections/invoices/BOQSummary.jsx";
import InvoiceNotes from "./Sections/invoices/InvoiceNotes.jsx";

// Import BOQ functions
import {
    createBOQItem,
    updateBOQItem,
    removeBOQItem,
    calculateBOQTotals
} from "../Helper/invoiceFunctions.js";


export default function PlantBOQ() {

    const [form, setForm] = useState({
        companyName: "",
        contactNumber: "",
        email: "",
        projectName: "",
        projectLocation: "",
        boqDate: new Date().toISOString().split("T")[0],
        boqEndDate: "",
        vatRate: 15,
        notes: ""
    });


    // Update form fields
    const updateForm = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    //------------------- BOQ ITEMS--------------------
    const [items, setItems] = useState([
        createBOQItem()
    ]);

    //--------------- Update BOQ item--------------------
    const updateItem = (index, field, value) => {
        setItems(current =>
            updateBOQItem(current, index, field, value)
        );
    };

    //---------------Add BOQ item--------------------
    const addItem = () => {
        setItems(current => [
            ...current,
            createBOQItem()
        ]);
    };

    // Remove BOQ item
    const removeItem = (index) => {
        setItems(current =>
            removeBOQItem(current, index)
        );
    };

    const { subtotal, vat, grandTotal } =
        calculateBOQTotals(items, form.vatRate);

    // SUBMIT BOQ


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

        alert("BOQ form prepared successfully!");
    };

    const handleSubmitForm = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:4000/api/AddBOQ",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save project");
            }

            alert("Project successfully added!");

            console.log(data);

        } catch (error) {
            console.error("Error:", error);
            alert(error.message);
        }
    };

    return (
        <>

            <PageHero
                eyebrow="Request Plant Hire & Service Hire"
                title={<>Plant & Machinery Hire Management.</>}
                description="Access reliable construction machinery, heavy equipment and professional services to support your construction, maintenance and infrastructure projects."
                image={BOQImage}
            />


            <div className="boq-container">

                <form onSubmit={handleSubmit}>

                    <div className="boq-header">

                        <h1>ZOWA CIVIL & INFRASTRUCTURE</h1>

                        <h2>Bill of Quantities (BOQ)</h2>

                        <p>Plant Hire & Service Hire</p>

                    </div>


                    {/* Client Information */}
                    <InvoiceForm
                        form={form}
                        updateForm={updateForm}
                    />


                    {/* BOQ Items */}
                    <BOQItemsTable
                        items={items}
                        updateItem={updateItem}
                        addItem={addItem}
                        removeItem={removeItem}
                    />


                    {/* BOQ Summary */}
                    <BOQSummary
                        form={form}
                        updateForm={updateForm}
                        subtotal={subtotal}
                        vat={vat}
                        grandTotal={grandTotal}
                    />


                    {/* Notes */}
                    <InvoiceNotes
                        form={form}
                        updateForm={updateForm}
                    />


                    {/* Submit */}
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
