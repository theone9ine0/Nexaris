import os
from kernel.registry import command

@command("ls")
def ls(ctx):
    items = os.listdir(ctx.cwd)

    return {
        "output": "\n".join(items),
        "cwd": ctx.cwd
    }

@command("pwd")
def pwd(ctx):
    return {"output": ctx.cwd, "cwd": ctx.cwd}