import { Link } from "react-router-dom";
import { useLogin } from "../../hooks/useLogin";
import "./Login.css";

export default function Login() {
    const { email, setEmail, password, setPassword, error, loading, handleSubmit } = useLogin();

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Login</h2>
                {error && <p className="login-error">{error}</p>}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="login-input"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="login-input"
                />
                <button type="submit" disabled={loading} className="login-button">
                    {loading ? "Logging in..." : "Login"}
                </button>
                <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
            </form>
        </div>
    );
}
