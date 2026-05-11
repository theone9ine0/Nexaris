const chatInput = document.getElementById("chatInput");
const chatBox = document.getElementById("chatBox");

chatInput.addEventListener("keydown", e => {
    if (e.key === "Enter") sendChat();
});

async function sendChat() {
    const msg = chatInput.value.trim();
    if (!msg) return;

    chatInput.value = "";

    addMsg("You: " + msg, "user");

    const data = await apiChat(msg);

    addMsg("AI: " + data.response, "ai");
}

function addMsg(text, type) {
    const div = document.createElement("div");
    div.textContent = text;
    div.className = type;
    chatBox.appendChild(div);
}