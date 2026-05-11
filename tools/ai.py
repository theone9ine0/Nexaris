from kernel.router import command
from llm import get_response

@command("ai")
def ai(ctx):
    prompt = ctx.command[3:].strip()

    return {
        "output": get_response(prompt),
        "cwd": ctx.cwd,
        "mode": "ai"
    }