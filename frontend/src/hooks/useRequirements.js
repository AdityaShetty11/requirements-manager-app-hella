import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getRequirements, createRequirement } from "../services/api";

export function useRequirements() {
    const [requirements, setRequirements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        getRequirements()
            .then(setRequirements)
            .catch(() => setError("Failed to load requirements"))
            .finally(() => setLoading(false));
    }, []);

    async function addRequirement(title, description, status) {
        const newReq = await createRequirement(title, description, status);
        setRequirements((prev) => [...prev, newReq]);
        return newReq;
    }

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return { requirements, loading, error, setError, addRequirement, handleLogout };
}
