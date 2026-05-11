const terminal = document.getElementById("terminalOutput");

function createBlock(block) {

    const wrapper = document.createElement("div");
    wrapper.className = "terminal-block";

    // ---------------- HEADER ----------------

    const header = document.createElement("div");
    header.className = "command-header";

    header.textContent =
        `▸ ${block.command} [${block.status}] @ ${block.cwd}`;

    // ---------------- OUTPUT ----------------

    const output = document.createElement("div");
    output.className = "command-output";

    output.style.whiteSpace = "pre-wrap";

    // ---------------- TERMINAL OUTPUT ----------------

    (block.output || []).forEach(line => {

        const div = document.createElement("div");

        div.textContent =
            typeof line === "string"
                ? line
                : line.label;

        output.appendChild(div);
    });

    // ---------------- AI HINTS ----------------

    if (block.ai_hints?.length) {

        const hints = document.createElement("div");

        hints.style.color = "#ffd166";
        hints.style.marginTop = "10px";

        block.ai_hints.forEach(hint => {

            const div = document.createElement("div");

            div.textContent = "AI: " + hint;

            hints.appendChild(div);
        });

        output.appendChild(hints);
    }

    // ---------------- COLLAPSE ----------------

    header.onclick = () => {

        output.style.display =
            output.style.display === "none"
                ? "block"
                : "none";
    };

    wrapper.appendChild(header);
    wrapper.appendChild(output);

    return wrapper;
}


// ---------------- RENDER TERMINAL ----------------

function renderTerminal() {

    terminal.innerHTML = "";

    kernelState.terminalStream.forEach(block => {

        const div = createBlock(block);

        terminal.appendChild(div);
    });

    terminal.scrollTop = terminal.scrollHeight;
}


// ---------------- EDITOR ----------------

function openEditor(path, content) {

    const modal = document.createElement("div");

    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100%";
    modal.style.height = "100%";
    modal.style.background = "#000000cc";

    const textarea = document.createElement("textarea");

    textarea.style.width = "80%";
    textarea.style.height = "70%";
    textarea.value = content;

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";

    saveBtn.onclick = async () => {

        await fetch("/fs/write", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                path,
                content: textarea.value
            })
        });

        document.body.removeChild(modal);
    };

    modal.appendChild(textarea);
    modal.appendChild(saveBtn);

    document.body.appendChild(modal);
}