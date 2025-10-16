import { useState } from "react";
import { createEstimate } from "../api";
import { useNavigate } from "react-router-dom";

/**
 * Form page for creating a new estimate.
 * Handles input state, validation, and API submission.
 */
export default function CreateEstimate() {
    const [form, setForm] = useState({
        customer_name: "",
        description: "",
        amount: 0,
        status: "pending",
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    /**
     * Updates form state based on user input.
     * Converts `amount` to a number automatically.
     */
    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({
            ...f,
            [name]: name === "amount" ? Number(value) : value,
        }));
    };

    /**
     * Handles form submission and creates a new estimate via API.
     * Navigates back to the estimates list after success.
     */
    const onSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await createEstimate(form);
            navigate("/estimates");
        } catch (err) {
            setError("Error al crear. Revisa el token o los campos.");
        }
    };

    return (
        <div className="page page--center" style={{ padding: "1rem" }}>
            <div className="card w-full" style={{ maxWidth: 640 }}>
                <div className="actions" style={{ justifyContent: "space-between", marginBottom: "1rem", display: "flex" }}>
                    <div>
                        <h2 className="heading">New Estimate</h2>
                        <p className="subtle">Create a new repair estimate for a customer.</p>
                    </div>
                    <button type="button" onClick={() => navigate(-1)} className="btn btn--ghost">Back</button>
                </div>

                <form onSubmit={onSubmit} className="form" style={{ marginTop: ".5rem" }}>
                    <label className="field">
                        <span className="label">Customer</span>
                        <input
                            name="customer_name"
                            placeholder="e.g., John Doe"
                            value={form.customer_name}
                            onChange={onChange}
                            required
                            className="input"/>
                    </label>

                    <label className="field">
                        <span className="label">Description</span>
                        <input
                            name="description"
                            placeholder="e.g., Brake pad replacement and inspection"
                            value={form.description}
                            onChange={onChange}
                            required
                            className="input"/>
                    </label>

                    <label className="field">
                        <span className="label">Amount (USD)</span>
                        <input
                            name="amount"
                            placeholder="0.00"
                            type="number"
                            step="0.01"
                            min="0"
                            value={form.amount}
                            onChange={onChange}
                            required
                            className="input"/>
                    </label>

                    <label className="field">
                        <span className="label">Status</span>
                        <select
                            name="status"
                            value={form.status}
                            onChange={onChange}
                            className="select">
                            <option value="pending">pending</option>
                            <option value="approved">approved</option>
                            <option value="rejected">rejected</option>
                        </select>
                    </label>

                    <div className="actions mt-4">
                        <button type="submit" className="btn">Create</button>
                        <button type="button" onClick={() => navigate(-1)} className="btn btn--ghost">Cancel</button>
                    </div>
                </form>

                {error && <p className="mt-4" style={{ color: "var(--err-fg)" }}>{error}</p>}
            </div>
        </div>
    );
}
