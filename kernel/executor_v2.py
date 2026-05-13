from kernel.contract import make_response
from kernel.plan_validator import validate_plan


class ExecutorV2:

    def __init__(self, state, registry, event_bus=None, policy=None):
        self.state = state
        self.registry = registry
        self.event_bus = event_bus
        self.policy = policy

    def execute_plan(self, plan: dict):

        ok, cleaned, errors = validate_plan(plan)

        if not ok:
            return make_response(
                type_="system",
                status="error",
                data={"errors": errors},
                cwd=self.state.cwd
            )

        steps = cleaned["steps"]
        trace = []

        for step in steps:
            result = self.execute_step(step)

            trace.append({
                "step": step,
                "result": result
            })

            if self.event_bus:
                self.event_bus.emit("step", result)

        return make_response(
            type_="terminal",
            status="ok",
            data={
                "trace": trace,
                "final": trace[-1]["result"] if trace else None
            },
            cwd=self.state.cwd
        )

    def execute_step(self, step: dict):
        op = step["op"]
        args = step.get("args")

        return self.registry.run(op, self, args)