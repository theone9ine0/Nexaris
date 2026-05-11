function formatOutput(data) {
    if (!data.output) return [];

    if (typeof data.output === "string") {
        return data.output.split("\n").map(x => ({ label: x }));
    }

    if (Array.isArray(data.output)) {
        return data.output.map(x => ({
            label: typeof x === "string" ? x : (x.name || JSON.stringify(x))
        }));
    }

    return [{ label: JSON.stringify(data.output) }];
}