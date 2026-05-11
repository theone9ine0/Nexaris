export function analyzeIntent(command) {
    const trimmed = command.trim();

    if (!trimmed) {
        return { type: "empty" };
    }

    const base = trimmed.split(" ")[0];

    // simple heuristics (we upgrade to AI later)
    const flags = {
        isFileOp: ["ls", "cd", "pwd", "cat", "edit"].includes(base),
        isSystem: ["clear", "help"].includes(base),
        isAIRequest: trimmed.startsWith("ask ") || trimmed.startsWith("ai ")
    };

    return {
        type: flags.isAIRequest ? "ai" : "command",
        base,
        raw: trimmed,
        confidence: 0.7,
        flags
    };
}