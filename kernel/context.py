class KernelContext:
    def __init__(self, command: str, state):
        self.command = command
        self.state = state

        self.base = command.split(" ")[0]
        self.history = state.history

    @property
    def cwd(self):
        return self.state.cwd