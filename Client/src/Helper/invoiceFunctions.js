
export const createBOQItem = () => ({
    vehicleRequestId: "",
    type: "Plant Hire",
    description: "",
    unit: 1,
    quantity: 1,
    rate: 0
});

export const updateBOQItem = (items, index, field, value) => {
    const updatedItems = [...items];

    updatedItems[index] = {
        ...updatedItems[index],
        [field]: value
    };

    return updatedItems;
};

export const removeBOQItem = (items, index) => {
    return items.filter((_, i) => i !== index);
};

export const calculateBOQTotals = (items, vatRate) => {
    const subtotal = items.reduce(
        (total, item) =>
            total + Number(item.quantity) * Number(item.rate) * Number(item.unit),
        0
    );

    const vat = subtotal * (Number(vatRate) / 100);

    return {
        subtotal,
        vat,
        grandTotal: subtotal + vat
    };
};
