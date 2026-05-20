import { useState } from "react";

export function useRequirementForm({ onAdd, onError }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("open");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        onError("");
        setSubmitting(true);
        try {
            await onAdd(title, description, status);
            setTitle("");
            setDescription("");
            setStatus("open");
        } catch (err) {
            onError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return { title, setTitle, description, setDescription, status, setStatus, submitting, handleSubmit };
}
