const API_BASE_URL = "http://localhost:5000/api";

export const generateThumbnail = async (payload: any) => {
  const response = await fetch(`${API_BASE_URL}/thumbnails/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const getThumbnails = async () => {
  const response = await fetch(`${API_BASE_URL}/thumbnails`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch thumbnails");
  }

  return data;
};