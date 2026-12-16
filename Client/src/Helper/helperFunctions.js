//My api port
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

//---------Take the api ------------
export const GetAllEntry = async (urlName) => {
   try {
    const path = urlName.startsWith("/") ? urlName : "/" + urlName;

    const response = await fetch(API_URL + path);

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

//---handle the time and date format
export const formatDateTime = (dateValue) => {
    if (!dateValue) return "";

    const date = new Date(dateValue);

    if (isNaN(date.getTime())) {
        return "Invalid date";
    }

    return date.toLocaleString("en-ZA", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Johannesburg"
    });
};
