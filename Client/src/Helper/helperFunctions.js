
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

//-----------------Add entry to the database ----------------
export const addEntryRequest = async (myEntry,urlName) => {
    const isFormData = myEntry instanceof FormData;
    const response = await fetch(API_URL + urlName, {
        method: 'POST',
        credentials: 'include',
        headers: isFormData ? undefined : {
            'Content-Type': 'application/json'
        },
        body: isFormData ? myEntry : JSON.stringify(myEntry)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.message || 'Unable to add request.');
    }
    return data;
};