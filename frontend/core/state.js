
const MAX_STREAM = 150;

window.kernelState = {
    cwd: "",
    terminalStream: [],
    expanded: new Set(),

    // 🧠 SINGLE MUTATION GATE
    commit(block) {

        this.terminalStream.push(block);

        if (this.terminalStream.length > MAX_STREAM) {
            this.terminalStream.shift();
        }
    }
};