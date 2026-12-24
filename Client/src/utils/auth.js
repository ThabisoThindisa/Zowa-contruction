// Retrieve the logged-in user
export const getUser = () => {
    return JSON.parse(localStorage.getItem("zowa-user") || "null");
};

// Retrieve the logged-in user's ID
export const getUserId = () => {
    const user = getUser();
    if (!user) return null;

    const id = Number(user.id);
    return Number.isInteger(id) && id > 0 ? id : null;
};