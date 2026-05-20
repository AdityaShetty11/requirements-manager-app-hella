const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function signup(email, password) {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.json()).detail);
}

export async function login(email, password) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.json()).detail);
    const data = await res.json();
    localStorage.setItem("token", data.access_token);
}

export async function getRequirements() {
    const res = await fetch(`${BASE_URL}/requirements`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    if (!res.ok) throw new Error("Failed to fetch requirements");
    return res.json();
}

export async function createRequirement(title, description, status) {
    const res = await fetch(`${BASE_URL}/requirements`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ title, description, status }),
    });
    if (!res.ok) throw new Error((await res.json()).detail);
    return res.json();
}
