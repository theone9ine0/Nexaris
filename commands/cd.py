from kernel.registry import command

@command(
    "cd",
    description="Change directory",
    category="filesystem"
)
def cd(ctx):

    parts = ctx.command.split(" ", 1)

    if len(parts) < 2:
        return {
            "output": ctx.cwd,
            "cwd": ctx.cwd
        }

    path = parts[1]

    try:

        new_cwd = ctx.state.vfs.cd(path)

        return {
            "output": new_cwd,
            "cwd": new_cwd
        }

    except Exception as e:

        return {
            "type": "error",
            "output": str(e),
            "cwd": ctx.cwd
        }