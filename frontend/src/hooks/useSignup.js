import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../services/api";

export function useSignup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await signup(email, password);
            navigate("/login");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return { email, setEmail, password, setPassword, error, loading, handleSubmit };
}
