import React, { useState } from "react";
import ArrowIcon from "../../components/ArrowIcon.jsx";
import "../../app.css";
import { addEntryRequest } from "../../Helper/helperFunctions.js";

export default function ContactForm() {
    const [formSent, setFormSent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        setIsSubmitting(true);
        setSubmitError("");

        const formData = new FormData(form);

        const payload = {
            name: formData.get("name"),
            email: formData.get("email"),
            subject: formData.get("subject"),
            message: formData.get("message")
        };

        try {
            const response = await addEntryRequest(payload, "/upload/contact");
            console.log("Enquiry submitted:", response);
            setFormSent(true);
            form.reset();
        } catch (error) {
            console.error(
                "Could not submit enquiry:",
                error
            );
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : "Could not send your enquiry. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }

    }



    if (formSent) {
        return (
            <div className="form-success" role="status">

                <span className="success-mark">✓</span>

                <h3>Thank you for your enquiry.</h3>

                <p>
                    Your enquiry has been sent. We’ll be in touch soon.
                </p>

                <a
                    className="text-link"
                    href="mailto:hello@civitech.co.za"
                >
                    Email us directly <ArrowIcon />
                </a>

            </div>
        );
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit}>

            <label>
                Your name
                <input
                    name="name"
                    type="text"
                    placeholder="How should we address you?"
                    required
                />
            </label>

            <label>
                Email address
                <input
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                />
            </label>

            <label>
                Query Subject
                <input
                    name="subject"
                    type="text"
                    placeholder="Your subject"
                    required
                />
            </label>

            <label>
                Tell us about your project
                <textarea
                    name="message"
                    rows="3"
                    placeholder="A few details to get us started..."
                    required
                />
            </label>

            {submitError && <p className="error-message" role="alert">{submitError}</p>}

            <button className="button button--dark" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send an enquiry"}
                {!isSubmitting && <ArrowIcon />}
            </button>

            <span className="form-note">
                We'll only use your details to get back to you.
            </span>

        </form>
    );
}