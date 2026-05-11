import os

def run_terminal(command: str, state):
    cmd = command.strip()

    # pwd
    if cmd == "pwd":
        return {
            "output": state.cwd,
            "cwd": state.cwd
        }

    # ls
    if cmd == "ls":
        try:
            items = os.listdir(state.cwd)
        except:
            items = []

        return {
            "output": items,
            "cwd": state.cwd
        }

    # cd
    if cmd.startswith("cd "):
        path = cmd[3:].strip()

        new_path = os.path.abspath(os.path.join(state.cwd, path))

        if os.path.exists(new_path):
            state.cwd = new_path

        return {
            "output": state.cwd,
            "cwd": state.cwd
        }

    return {
        "output": f"unknown command: {cmd}",
        "cwd": state.cwd
    }