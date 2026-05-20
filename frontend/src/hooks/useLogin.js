import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/api";

export function useLogin() {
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
            await login(email, password);
            navigate("/requirements");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return { email, setEmail, password, setPassword, error, loading, handleSubmit };
}
