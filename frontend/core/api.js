async function apiTerminal(cmd) {
    const res = await fetch("/terminal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd })
    });

    return await res.json();
}

async function apiChat(message) {
    const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    });

    return await res.json();
}

async function apiFS(path) {
    const res = await fetch(`/file?path=${encodeURIComponent(path)}`);
    return await res.json();
}