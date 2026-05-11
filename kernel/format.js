function formatOutput(data) {
    const output = data.output;

    if (!output) return [];

    if (typeof output === "string") {
        return output.split("\n").map(x => ({
            type: "text",
            label: x
        }));
    }

    return output.map(item => ({
        type: item.type || "text",
        label: item.name || item.label || String(item)
    }));
}