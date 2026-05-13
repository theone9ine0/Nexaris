import os
from kernel.models.op_context import OpContext
from kernel.models.op_result import OpResult

def ls(ctx: OpContext, args=None):
    try:
        items = os.listdir(ctx.cwd)
        return OpResult(
            status="ok",
            cwd=ctx.cwd,
            output=items
        )
    except Exception as e:
        return OpResult(
            status="error",
            cwd=ctx.cwd,
            error=str(e)
        )

def print_op(ctx: OpContext, text):
    return OpResult(
        status="ok",
        cwd=ctx.cwd,
        output=[str(text)]
    )
