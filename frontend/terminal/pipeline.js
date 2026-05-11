
import { apiTerminal, apiChat } from "../core/api.js";
import { analyzeIntent } from "../core/intent.js";
import { formatOutput } from "./format.js";

export async function processCommand(cmd, kernelState, stream) {

    const intent = analyzeIntent(cmd);

    // ---------------- AI ROUTE ----------------
    if (intent.type === "ai") {

        const data = await apiChat(cmd);

        stream.push({
            id: crypto.randomUUID(),
            command: cmd,
            type: "ai",
            cwd: kernelState.cwd,
            status: "done",
            output: [
                { type: "text", label: data.response }
            ],
            timestamp: Date.now()
        });

        return;
    }

    // ---------------- SHELL ROUTE ----------------
    const data = await apiTerminal(cmd);

    kernelState.cwd = data.cwd;

    stream.push({
        id: crypto.randomUUID(),
        command: cmd,
        type: "command",
        cwd: data.cwd,
        status: data.status || "done",
        output: formatOutput(data),
        timestamp: Date.now()
    });
}