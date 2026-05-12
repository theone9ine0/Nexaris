from kernel.analyzer import analyze_command
from kernel.context import KernelContext
from kernel.registry import COMMANDS
from ai.ai import ai_chat


def route(command: str, state):

    analysis = analyze_command(command)

    if not analysis or analysis.get("type") == "empty":
        return {
            "channel": "system",
            "type": "empty",
            "data": ""
        }

    ctx = KernelContext(command, state)
    base = analysis.get("base", "")

    handler = COMMANDS.get(base)

    # ================= COMMAND PATH =================
    if handler:
        result = handler["fn"](ctx)

        return {
            "channel": "terminal",
            "type": "command",
            "data": result
        }

    # ================= AI PATH =================
    ai_response = ai_chat(command)

    return {
        "channel": "chat",
        "type": "ai",
        "data": ai_response
    }