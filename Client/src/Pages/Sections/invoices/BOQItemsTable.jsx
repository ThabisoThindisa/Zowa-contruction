
import React, { useEffect, useState } from "react";
import { GetAllEntry } from "../../../Helper/helperFunctions.js";

export default function BOQItemsTable({
    items,
    updateItem,
    addItem,
    removeItem
}) {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setLoading(true);
                setError("");

                const vehicleData = await GetAllEntry("heavyvehiclerequests");
                if (!Array.isArray(vehicleData)) {
                    throw new Error("Vehicle requests response was not a list.");
                }

                setVehicles(vehicleData);
            } catch (error) {
                console.error("Error fetching vehicles:", error);
                setError(error.message || "Failed to retrieve vehicles.");
            } finally {
                setLoading(false);
            }
        };

        fetchVehicles();
    }, []);

    return (
        <section className="boq-section">
            <h3>2. BOQ Items</h3>
            {error && <p className="error-message">{error}</p>}

            <div className="boq-table-wrapper">
                <table className="boq-table">
                    <thead>
                        <tr>
                            <th>Vehicle Type</th>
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
                                            value={item.vehicleRequestId || ""}
                                            onChange={(e) => {
                                                const vehicle = vehicles.find(
                                                    (entry) =>
                                                        String(entry.VehicleRequestID) === e.target.value
                                                );

                                                updateItem(index, "vehicleRequestId", e.target.value);
                                                updateItem(index, "type", vehicle?.VehicleType || "");

                                                if (vehicle) {
                                                    updateItem(index, "description", vehicle.MachineryDescription || "");
                                                    updateItem(index, "unit", "Day");
                                                    updateItem(index, "quantity", vehicle.Quantity ?? 1);
                                                    updateItem(index, "rate", vehicle.RatePerDay ?? 0);
                                                }
                                            }}
                                            required
                                        >
                                            <option value="">
                                                {loading
                                                    ? "Loading vehicles..."
                                                    : vehicles.length
                                                        ? "Select Vehicle Request"
                                                        : "No vehicle requests available"}
                                            </option>

                                            {vehicles.map((vehicle) => (
                                                <option
                                                    key={vehicle.VehicleRequestID}
                                                    value={vehicle.VehicleRequestID}
                                                >
                                                    {vehicle.VehicleType}
                                                    {vehicle.u_first_name || vehicle.u_last_name
                                                        ? ` - ${[vehicle.u_first_name, vehicle.u_last_name].filter(Boolean).join(" ")}`
                                                        : ""}

                                                </option>
                                            ))}
                                        </select>
                                    </td>

                                    <td>
                                        <input
                                            value={item.description}
                                            placeholder="Description"
                                            onChange={(e) =>
                                                updateItem(index, "description", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    <td>
                                        <select
                                            value={item.unit}
                                            onChange={(e) =>
                                                updateItem(index, "unit", e.target.value)
                                            }
                                        >
                                            <option>Day</option>
                                            <option>Hour</option>
                                            <option>Week</option>
                                            <option>Month</option>
                                        </select>
                                    </td>

                                    <td>
                                        <input
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            value={item.quantity}
                                            onChange={(e) =>
                                                updateItem(index, "quantity", e.target.value)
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
                                                updateItem(index, "rate", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    <td>R {amount.toFixed(2)}</td>

                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => removeItem(index)}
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
    );
}
