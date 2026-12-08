
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

export const GetAllEntry = async (urlName) => {
   try {
    const path = urlName.startsWith("/") ? urlName : "/" + urlName;

    const response = await fetch(API_URL + path, {
      credentials: "include"
    });

    if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Failed to get entry.');
    }
    const data = await response.json();
    return data.data ?? data;
  } catch (error) {
    throw error;
  }
};