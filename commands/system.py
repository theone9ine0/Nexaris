from kernel.registry import command

@command("pwd", description="Print working directory", category="filesystem")
def pwd(ctx):
    return {
        "output": ctx.cwd
    }