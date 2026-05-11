
import { renderTerminal } from "../terminal/terminal.js";
import { bootAgentSystem } from "../agents/boot.js";

/* ---------------- RUNTIME STATE GUARD ---------------- */

function ensureKernelState() {
    if (!window.kernelState) {
        window.kernelState = {
            cwd: "",
            terminalStream: [],
            expanded: new Set()
        };
    }
}

/* ---------------- BOOT SEQUENCE ---------------- */

function bootTerminal() {

    window.kernelState.terminalStream.push({
        id: crypto.randomUUID(),
        command: "boot",
        type: "system",
        cwd: window.kernelState.cwd,
        status: "online",
        timestamp: Date.now(),

        output: [
            {
                type: "text",
                label:
`╔══════════════════════════════════════╗
║            NEXARIS CORE              ║
║      AI Terminal Runtime Layer       ║
╚══════════════════════════════════════╝`
            },
            {
                type: "text",
                label:
`System initializing...

✔ Kernel loaded
✔ Virtual filesystem mounted
✔ Terminal renderer active
✔ AI layer connected

Welcome.

Type "help" or ask anything naturally.`
            }
        ]
    });
}

/* ---------------- AI WELCOME LAYER ---------------- */

function bootAIIntro() {

    window.kernelState.terminalStream.push({
        id: crypto.randomUUID(),
        command: "ai",
        type: "ai",
        cwd: window.kernelState.cwd,
        status: "active",
        timestamp: Date.now(),

        output: [
            {
                type: "text",
                label:
`I am Nexaris.

I can:
- execute commands
- explain your project
- edit files safely
- run agents
- assist development decisions

Ask naturally. I will respond in context.`
            }
        ]
    });
}

/* ---------------- PUBLIC ENTRYPOINT ---------------- */

export function bootRuntime() {

    ensureKernelState();

    bootTerminal();

    bootAIIntro();

    renderTerminal();

    // optional agent system hook
    try {
        bootAgentSystem?.();
    } catch (e) {
        console.warn("Agent system not loaded yet.");
    }
}