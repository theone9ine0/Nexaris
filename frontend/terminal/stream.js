const MAX_STREAM = 150;

export function createStream(kernelState) {
    return {
        push(block) {
            kernelState.terminalStream.push(block);

            if (kernelState.terminalStream.length > MAX_STREAM) {
                kernelState.terminalStream.shift();
            }
        }
    };
}