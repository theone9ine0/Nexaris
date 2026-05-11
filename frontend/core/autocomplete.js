export function suggestCommand(input, palette = []) {

    const matches = palette
        .filter(c => c.name.startsWith(input))
        .slice(0, 5);

    return matches.map(m => ({
        text: m.name,
        description: m.description
    }));
}