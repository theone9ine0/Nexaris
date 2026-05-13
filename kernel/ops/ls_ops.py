import os
from kernel.models.op_context import OpContext
from kernel.models.op_result import OpResult


def op_ls(ctx: OpContext, args=None):
    """
    List files and directories in the current working directory.
    Returns structured objects for clean UI rendering.
    """

    cwd = ctx.cwd or os.getcwd()

    try:
        entries = os.listdir(cwd)
    except Exception as e:
        return OpResult(
            status="error",
            cwd=cwd,
            output=[{"type": "error", "message": str(e)}]
        )

    output = []

    for name in entries:
        full_path = os.path.join(cwd, name)
        is_dir = os.path.isdir(full_path)

        output.append({
            "name": name,
            "type": "dir" if is_dir else "file"
        })

    return OpResult(
        status="ok",
        cwd=cwd,
        output=output
    )
