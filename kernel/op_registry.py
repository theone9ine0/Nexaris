from typing import Any
from kernel.models.op_context import OpContext
from kernel.models.op_result import OpResult


class OpRegistry:
    def __init__(self):
        self.ops = {}

    def register(self, name: str, fn):
        """
        Register an op by name.
        """
        self.ops[name] = fn

    def run(self, name: str, executor, args: Any):
        """
        Execute a registered op.
        """
        op = self.ops.get(name)

        if not op:
            return OpResult(
                status="error",
                error=f"Unknown op: {name}",
                cwd=executor.state.cwd
            ).model_dump()

        ctx = OpContext(
            cwd=executor.state.cwd,
            state=executor.state
        )

        result = op(ctx, args)

        if result.cwd:
            executor.state.cwd = result.cwd

        return result.model_dump()

    def list(self):
        return list(self.ops.keys())