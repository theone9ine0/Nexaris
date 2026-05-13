import os

def run_terminal(command: str, state):
    cmd = command.strip()

    def resp(output):
        return {
            "output": output,
            "cwd": state.cwd,
            "status": "done"
        }

    # pwd
    if cmd == "pwd":
        return resp(state.cwd)

    # ls
    if cmd == "ls":
        try:
            items = os.listdir(state.cwd)
        except Exception as e:
            items = [f"error: {str(e)}"]

        return resp({
            "type": "list",
            "data": items
        })

    # cd
    if cmd.startswith("cd "):
        path = cmd[3:].strip()
        new_path = os.path.abspath(os.path.join(state.cwd, path)) if not os.path.isabs(path) else path

        if os.path.exists(new_path):
            state.cwd = new_path
        else:
            return resp(f"no such path: {new_path}")

        return resp(state.cwd)

    return resp(f"unknown command: {cmd}")