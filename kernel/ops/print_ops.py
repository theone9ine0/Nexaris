from kernel.models.op_context import OpContext
from kernel.models.op_result import OpResult

def op_print(ctx: OpContext, text):
    return OpResult(
        status="ok",
        cwd=ctx.cwd,
        output=[str(text)]
    )
