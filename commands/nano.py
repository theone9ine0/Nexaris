from kernel.registry import command
import os

@command("nano")
def nano(ctx):

    args = ctx.command.split(" ", 1)

    if len(args) < 2:
        return {
            "output": "Usage: nano <file>",
            "cwd": ctx.cwd
        }

    path = args[1]
    full = os.path.join(ctx.cwd, path)

    content = ""

    if os.path.exists(full):
        with open(full, "r", encoding="utf-8") as f:
            content = f.read()

    return {
        "output": content,
        "cwd": ctx.cwd,
        "type": "editor_open",
        "path": full
    }