from kernel.router import COMMANDS 
from tools.shell import fallback_shell

def execute(ctx):
    base = ctx.command.split(" ")[0]

    if base in COMMANDS:
        return COMMANDS[base](ctx)

    return fallback_shell(ctx)