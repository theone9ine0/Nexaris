import subprocess
import os
from kernel.context import KernelContext


ALIASES = {
    "list": "ls",
    "dir": "ls"
}


def run_terminal(command: str, ctx: KernelContext):

    ctx.state.history.append(command)

    cwd = ctx.state.cwd

    cmd = command.strip()

    # normalize aliases
    cmd = ALIASES.get(cmd, cmd)

    # split command
    parts = cmd.split()
    base = parts[0]
    args = parts[1:]

    # ================= AI MODE =================
    if base == "ai":
        from ai.llm import get_response
        return {
            "output": get_response(" ".join(args)),
            "cwd": cwd
        }

    # ================= CD =================
    if base == "cd":
        path = " ".join(args)
        new_path = os.path.abspath(os.path.join(cwd, path))

        if os.path.exists(new_path):
            ctx.state.cwd = new_path   # ✅ FIXED HERE
            return {"output": "", "cwd": new_path}

        return {"output": "Path not found", "cwd": cwd}

    # ================= SHELL =================
    result = subprocess.run(
        cmd,
        shell=True,
        cwd=cwd,
        capture_output=True,
        text=True
    )

    return {
        "output": result.stdout or result.stderr,
        "cwd": cwd
    }