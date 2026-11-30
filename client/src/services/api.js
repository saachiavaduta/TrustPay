export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function checkApiHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || `Server returned status ${response.status}`);
  }

  return data;
}
