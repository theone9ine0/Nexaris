from kernel.registry import command

@command(
    "ls",
    description="List files",
    category="filesystem"
)
def ls(ctx):

    try:
        items = ctx.state.vfs.ls()

        return {
            "type": "text",
            "output": "\n".join(items),
            "cwd": ctx.cwd
        }

    except Exception as e:

        return {
            "type": "error",
            "output": str(e),
            "cwd": ctx.cwd
        }