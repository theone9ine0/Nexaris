# kernel/commands.py
COMMANDS = {}


def register(name):
    def wrapper(fn):
        COMMANDS[name] = {
            "fn": fn
        }
        return fn
    return wrapper


# ================= EXAMPLE COMMANDS =================

@register("echo")
def echo(ctx):
    return {
        "type": "text",
        "output": ctx.command,
        "meta": {}
    }

@register("ping")
def ping(ctx):
    return {
        "type": "text",
        "output": "pong",
        "meta": {}
    }