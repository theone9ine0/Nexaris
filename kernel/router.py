from kernel.registry import COMMANDS
from kernel.context import KernelContext
from kernel.shell import run_shell
from kernel.analyzer import analyze_command
from ai.interpreter import interpret_result

def normalize(result, state):

    if not isinstance(result, dict):
        return {
            "type": "text",
            "output": str(result),
            "cwd": state.cwd,
            "meta": {}
        }

    result.setdefault("type", "text")
    result.setdefault("meta", {})
    result.setdefault("cwd", state.cwd)

    return result
def route(command: str, state):

    analysis = analyze_command(command)

    if analysis["type"] == "empty":
        return {
            "output": "",
            "cwd": state.cwd
        }

    ctx = KernelContext(command, state)

    base = analysis["base"]

    handler = COMMANDS.get(base)

    # Registered Python command
    if handler:
        result = handler["fn"](ctx)
        return interpret_result(command, result)

    # Shell fallback
    result = run_shell(command, ctx)

    return interpret_result(command, result)