import os
from kernel.models.op_context import OpContext
from kernel.models.op_result import OpResult


def cd(ctx: OpContext, path):

    if not path:
        return OpResult(
            status="error",
            error="missing path",
            cwd=ctx.cwd
        )

    new_path = os.path.abspath(
        os.path.join(ctx.cwd, path)
    )

    if not os.path.exists(new_path):
        return OpResult(
            status="error",
            error="path not found",
            cwd=ctx.cwd
        )

    return OpResult(
        status="ok",
        cwd=new_path,
        output=[f"changed directory -> {new_path}"]
    )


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
            error=str(e),
            cwd=ctx.cwd
        )


def print_op(ctx: OpContext, text):

    return OpResult(
        status="ok",
        cwd=ctx.cwd,
        output=[str(text)]
    )