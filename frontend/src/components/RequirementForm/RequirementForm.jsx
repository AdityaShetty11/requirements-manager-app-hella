import { useRequirementForm } from "../../hooks/useRequirementForm";
import "./RequirementForm.css";

export default function RequirementForm({ onAdd, onError }) {
    const { title, setTitle, description, setDescription, status, setStatus, submitting, handleSubmit } = useRequirementForm({ onAdd, onError });

    return (
        <form onSubmit={handleSubmit} className="req-form">
            <h3>Add Requirement</h3>
            <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="req-form-input"
            />
            <input
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="req-form-input"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="req-form-input">
                <option value="open">Open</option>
                <option value="processed">Processed</option>
                <option value="obsolete">Obsolete</option>
            </select>
            <button type="submit" disabled={submitting} className="req-form-button">
                {submitting ? "Adding..." : "Add Requirement"}
            </button>
        </form>
    );
}
