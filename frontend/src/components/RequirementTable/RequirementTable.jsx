import "./RequirementTable.css";

export default function RequirementTable({ requirements }) {
    return (
        <table className="req-table">
            <thead>
                <tr>
                    <th className="req-th">ID</th>
                    <th className="req-th">Title</th>
                    <th className="req-th">Description</th>
                    <th className="req-th">Status</th>
                    <th className="req-th">Created At</th>
                </tr>
            </thead>
            <tbody>
                {requirements.map((req) => (
                    <tr key={req.id}>
                        <td className="req-td">{req.id}</td>
                        <td className="req-td">{req.title}</td>
                        <td className="req-td">{req.description || "—"}</td>
                        <td className="req-td">
                            <span className={`req-badge req-badge--${req.status}`}>
                                {req.status}
                            </span>
                        </td>
                        <td className="req-td">{new Date(req.created_at).toLocaleString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
