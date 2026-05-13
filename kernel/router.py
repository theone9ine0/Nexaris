from kernel.analyzer import analyze_command
from kernel.context import KernelContext
from kernel.loader import COMMANDS
from ai.ai import ai_chat
from kernel.contract import make_response


def route(command: str, state):

    analysis = analyze_command(command)

    # ================= EMPTY INPUT =================
    if not analysis or analysis.get("type") == "empty":
        ai_response = ai_chat(command)
        return make_response(
            type_="chat",
            data={"output": [ai_response]},   # FIXED
            cwd=state.cwd
        )

    ctx = KernelContext(command, state)
    base = analysis.get("base", "")

    # ================= COMMAND PATH =================
    handler = COMMANDS.get(base)
    if handler:
        result = handler["fn"](ctx)
        return make_response(
            type_="terminal",
            data={"output": result},          # result is already a list
            cwd=state.cwd
        )

    # ================= AI PATH =================
    ai_response = ai_chat(command)
    return make_response(
        type_="chat",
        data={"output": [ai_response]},       # FIXED
        cwd=state.cwd
    )
