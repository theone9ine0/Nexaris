
export function renderTerminal(kernelState, terminalEl) {

    terminalEl.innerHTML = "";

    for (const block of kernelState.terminalStream) {

        const wrapper = document.createElement("div");
        wrapper.className = "term-block";

        const header = document.createElement("div");
        header.className = "term-header";

        header.textContent =
            `▸ ${block.command} [${block.status}] @ ${block.cwd}`;

        const output = document.createElement("div");
        output.className = "term-output";

        (block.output || []).forEach(line => {

            const div = document.createElement("div");

            div.textContent =
                typeof line === "string"
                    ? line
                    : line.label;

            output.appendChild(div);
        });

        header.onclick = () => {
            output.style.display =
                output.style.display === "none"
                    ? "block"
                    : "none";
        };

        wrapper.appendChild(header);
        wrapper.appendChild(output);

        terminalEl.appendChild(wrapper);
    }

    requestAnimationFrame(() => {
        terminalEl.scrollTop = terminalEl.scrollHeight;
    });
}