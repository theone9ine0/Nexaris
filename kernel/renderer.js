const terminal = document.getElementById("terminalOutput");

function renderTerminal() {
    terminal.innerHTML = "";

    kernelState.terminalBlocks.forEach(block => {

        const wrapper = document.createElement("div");

        const header = document.createElement("div");
        header.textContent = `▸ ${block.command} [${block.status}] @ ${kernelState.cwd}`;

        const output = document.createElement("div");

        block.output.forEach(line => {
            const div = document.createElement("div");
            div.textContent = line.label;
            output.appendChild(div);
        });

        wrapper.appendChild(header);
        wrapper.appendChild(output);

        terminal.appendChild(wrapper);
    });

    terminal.scrollTop = terminal.scrollHeight;
}