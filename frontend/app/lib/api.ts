const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const getAuthHeaders = () => {
  if (typeof window === "undefined") {
    return {};
  }

  const token = localStorage.getItem("traveloop_token");
  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
};

export const login = async (email: string, password: string) => {
  const response = await fetch(
    `${API_BASE}/api/auth/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }
  );

  if (!response.ok) {
    throw new Error("Invalid login");
  }

  return response.json();
};

export const register = async (
  name: string,
  email: string,
  password: string
) => {
  const response = await fetch(
    `${API_BASE}/api/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    }
  );

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Registration failed");
  }

  return response.json();
};

export const createTrip = async (
  title: string,
  description: string,
  startDate: string,
  endDate: string
) => {
  const response = await fetch(`${API_BASE}/api/trips`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ title, description, startDate, endDate }),
  });

  if (!response.ok) {
    throw new Error("Failed to create trip");
  }

  return response.json();
};

export const getTrips = async () => {
  const response = await fetch(`${API_BASE}/api/trips`, {
    headers: {
      ...getAuthHeaders(),
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load trips");
  }

  return response.json();
};
