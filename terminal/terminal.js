import { apiTerminal, apiChat, apiAgent } from "../core/api.js";
import { analyzeIntent } from "../core/intent.js";
import { formatOutput } from "./format.js";

import {
    createAgent,
    updateAgent,
    loadAgents
} from "../core/agentStore.js";

/* ---------------- MAIN ENTRY ---------------- */

export async function runTerminal(cmd) {

    const intent = analyzeIntent(cmd);

    /* ---------------- AGENT MODE ---------------- */

    if (cmd.startsWith("agent ") || cmd.startsWith("goal ")) {

        const goal = cmd.replace("agent ", "").replace("goal ", "");

        const agent = createAgent(goal);

        const data = await apiAgent({
            goal,
            agentId: agent.id
        });

        updateAgent(agent.id, {
            status: "running",
            steps: data.steps || []
        });

        kernelState.terminalStream.push({
            id: crypto.randomUUID(),
            command: cmd,
            type: "agent",
            status: "running",
            agentId: agent.id,
            output: [
                { type: "text", label: "🧠 Persistent Agent started..." },
                { type: "text", label: data.summary || "Planning..." }
            ],
            cwd: kernelState.cwd,
            timestamp: Date.now()
        });

        renderTerminal();
        refreshExplorer();
        return;
    }

    /* ---------------- AI ROUTE ---------------- */

    if (intent.type === "ai") {

        const data = await apiChat(cmd);

        kernelState.terminalStream.push({
            id: crypto.randomUUID(),
            command: cmd,
            type: "ai",
            output: [{ type: "text", label: data.response }],
            cwd: kernelState.cwd,
            status: "done",
            timestamp: Date.now(),
            ai_hints: []
        });

        renderTerminal();
        return;
    }

    /* ---------------- SHELL ROUTE ---------------- */

    const data = await apiTerminal(cmd);

    kernelState.cwd = data.cwd;

    kernelState.terminalStream.push({
        id: crypto.randomUUID(),
        command: cmd,
        type: "command",
        cwd: data.cwd,
        status: data.status || "done",
        output: formatOutput(data),
        ai_hints: data.ai_hints || [],
        timestamp: Date.now()
    });

    renderTerminal();
    refreshExplorer();
}