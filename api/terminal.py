import subprocess
import os
from kernel.context import KernelContext

def run_terminal(command: str, ctx: KernelContext):

    ctx.state.history.append(command)

    cwd = ctx.cwd

    # AI MODE
    if command.startswith("ai "):
        from llm import get_response
        return {
            "output": get_response(command[3:]),
            "cwd": cwd
        }

    # CD
    if command.startswith("cd "):
        path = command[3:].strip()
        new_path = os.path.abspath(os.path.join(cwd, path))

        if os.path.exists(new_path):
            ctx.cwd = new_path
            return {"output": "", "cwd": new_path}

        return {"output": "Path not found", "cwd": cwd}

    # SHELL EXEC
    result = subprocess.run(
        command,
        shell=True,
        cwd=cwd,
        capture_output=True,
        text=True
    )

    return {
        "output": result.stdout or result.stderr,
        "cwd": cwd
    }