from kernel.router import COMMANDS 
from tools.shell import fallback_shell
class Executor:
    def __init__(self, registry, event_bus, state, policy):
        self.registry = registry
        self.event_bus = event_bus
        self.state = state
        self.policy = policy

    def execute_plan(self, plan):
        steps = plan.get("steps", [])
        results = []

        for step in steps:
            results.append(step)

        return results
def execute(ctx):
    base = ctx.command.split(" ")[0]

    if base in COMMANDS:
        return COMMANDS[base](ctx)

    return fallback_shell(ctx)