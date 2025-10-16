import { useEffect, useState } from "react";
import { fetchEstimates, updateEstimateStatus } from "../api";
import { Link, useNavigate } from "react-router-dom";

/**
 * Displays a list of repair estimates with filtering and status update options.
 * Handles API data loading, token expiration, and logout.
 */
export default function EstimatesList() {
    const [items, setItems] = useState([]);
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    /**
     * Loads the list of estimates from the backend.
     * If the token is missing or expired, redirects to login.
     */
    const load = async () => {
        try {
            setLoading(true);
            const data = await fetchEstimates(status || undefined);
            setItems(data);
        } catch (e) {
            // Si 401 → no hay token o expiró
            localStorage.removeItem("token");
            navigate("/");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Re-fetches data when the filter changes.
        load();
    }, [status]);

    /**
     * Updates the status of a given estimate and reloads the list.
     */
    const changeStatus = async (id, newStatus) => {
        await updateEstimateStatus(id, newStatus);
        load();
    };

    return (
        <div className="page">
            <div className="container">
                <header className="toolbar" style={{ background: "transparent", padding: 0, border: "none", marginBottom: "1.25rem", display: "flex", justifyContent: "space-between" }}>
                    <div>
                        <h1 className="heading" style={{ fontSize: "1.75rem" }}>Repair Estimates</h1>
                        <p className="subtle">Manage, filter and update estimate statuses.</p>
                    </div>

                    <div className="actions">
                        <button onClick={load} disabled={loading} className="btn btn--ghost">
                            {loading ? "Refreshing…" : "Refresh"}
                        </button>
                        <Link to="/create" className="link-btn">+ New Estimate</Link>
                        <button
                            onClick={() => { localStorage.removeItem("token"); navigate("/"); }}
                            className="btn btn--ghost">
                            Logout
                        </button>
                    </div>
                </header>

                <div className="toolbar">
                    <label className="actions" style={{ gap: 8 }}>
                        <span className="muted">Status:</span>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="select">
                            <option value="">(all)</option>
                            <option value="pending">pending</option>
                            <option value="approved">approved</option>
                            <option value="rejected">rejected</option>
                        </select>
                    </label>
                    <div className="spacer">{items.length} result{items.length === 1 ? "" : "s"}</div>
                </div>

                <div className="table-wrap">
                    <table className="table">
                        <thead>
                            <tr>
                                {["ID", "Customer", "Description", "Amount", "Status", "Actions"].map(h => (
                                    <th key={h}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((e, idx) => {
                                const amount = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(e.amount ?? 0);
                                const badgeCls =
                                    e.status === "approved" ? "badge badge--approved" :
                                        e.status === "rejected" ? "badge badge--rejected" :
                                            "badge badge--pending";
                                return (
                                    <tr key={e.id} className={idx % 2 ? "row-odd" : ""}>
                                        <td>{e.id}</td>
                                        <td>{e.customer_name}</td>
                                        <td style={{ opacity: .9 }}>{e.description}</td>
                                        <td style={{ fontWeight: 600 }}>{amount}</td>
                                        <td><span className={badgeCls}>{e.status}</span></td>
                                        <td>
                                            <div className="actions">
                                                <button onClick={() => changeStatus(e.id, "approved")} className="btn btn--ok btn--ghost">Approve</button>
                                                <button onClick={() => changeStatus(e.id, "rejected")} className="btn btn--err btn--ghost">Reject</button>
                                                <button onClick={() => changeStatus(e.id, "pending")} className="btn btn--warn btn--ghost">Pending</button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}

                            {!items.length && (
                                <tr>
                                    <td colSpan="6" className="center muted" style={{ padding: "32px" }}>
                                        No records found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
