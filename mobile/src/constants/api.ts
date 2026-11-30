export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export interface HealthResponse {
  success: boolean;
  message: string;
  status?: string;
  timestamp?: string;
}

export async function checkApiHealth(): Promise<HealthResponse> {
  if (!API_BASE_URL) {
    throw new Error("EXPO_PUBLIC_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/api/health`);
  const data: HealthResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || `Server returned status ${response.status}`);
  }

  return data;
}
