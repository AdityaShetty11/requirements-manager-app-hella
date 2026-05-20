import { Link } from "react-router-dom";
import { useSignup } from "../../hooks/useSignup";
import "./Signup.css";

export default function Signup() {
    const { email, setEmail, password, setPassword, error, loading, handleSubmit } = useSignup();

    return (
        <div className="signup-container">
            <form onSubmit={handleSubmit} className="signup-form">
                <h2>Sign Up</h2>
                {error && <p className="signup-error">{error}</p>}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="signup-input"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="signup-input"
                />
                <button type="submit" disabled={loading} className="signup-button">
                    {loading ? "Creating account..." : "Sign Up"}
                </button>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
}
