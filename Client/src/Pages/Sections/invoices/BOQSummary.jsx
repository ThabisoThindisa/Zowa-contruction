
import React from "react";

export default function BOQSummary({
    form,
    updateForm,
    subtotal,
    vat,
    grandTotal
}) {
    return (
        <section className="boq-section">
            <h3>3. Cost Summary</h3>

            <div className="boq-summary">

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
                        name="vatRate"
                        value={form.vatRate}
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
    );
}
