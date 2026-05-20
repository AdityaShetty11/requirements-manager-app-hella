import { useRequirements } from "../hooks/useRequirements";
import RequirementForm from "../components/RequirementForm/RequirementForm";
import RequirementTable from "../components/RequirementTable/RequirementTable";
import "./Requirements.css";

export default function Requirements() {
    const { requirements, loading, error, setError, addRequirement, handleLogout } = useRequirements();

    return (
        <div className="req-page">
            <div className="req-header">
                <h2>Requirements</h2>
                <button onClick={handleLogout} className="req-logout-button">Logout</button>
            </div>

            {error && <p className="req-error">{error}</p>}

            <RequirementForm onAdd={addRequirement} onError={setError} />

            {loading ? (
                <p>Loading...</p>
            ) : (
                <RequirementTable requirements={requirements} />
            )}
        </div>
    );
}
