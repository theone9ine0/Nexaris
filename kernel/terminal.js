
import { processCommand } from "./pipeline.js";
import { renderTerminal } from "./renderer.js";
import { createStream } from "./stream.js";

const terminalInput = document.getElementById("terminalInput");
const terminalEl = document.getElementById("terminalOutput");

const stream = createStream(window.kernelState);

/* ---------------- INPUT ONLY ---------------- */

terminalInput.addEventListener("keydown", async (e) => {
    if (e.key !== "Enter") return;

    e.preventDefault();

    const cmd = terminalInput.value.trim();
    if (!cmd) return;

    terminalInput.value = "";

    await processCommand(cmd, window.kernelState, stream);

    renderTerminal(window.kernelState, terminalEl);
});