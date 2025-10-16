import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api";

export default function Login() {
    const [username, setUsername] = useState("admin");
    const [password, setPassword] = useState("admin123");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    /**
     * Handles login form submission.
     * Calls the API, stores the JWT token, and redirects the user.
     */
    const onSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await login(username, password);
            localStorage.setItem("token", res.data.access_token); // Consider sessionStorage if token shouldn't persist after closing the tab
            navigate("/estimates");
        } catch (err) {
            setError("Credenciales inválidas"); // Generic error message (avoid leaking API info)
        }
    };

    return (
        <div className="page page--center">
            <div className="card card--narrow center">
                <h2 className="heading mt-4">Sign In</h2>
                <form onSubmit={onSubmit} className="form mt-4">
                    <input
                        className="input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Username"/>
                    <input
                        className="input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        type="password"/>
                    <button type="submit" className="btn">Log In</button>
                </form>

                {error && <p className="mt-4" style={{ color: "var(--err-fg)" }}>{error}</p>}

                <p className="mt-6 muted" style={{ fontSize: ".9em" }}>
                    Default user: <b>admin</b> / <b>admin123</b>
                </p>
            </div>
        </div>
    );
}
