import subprocess

def fallback_shell(ctx):
    result = subprocess.run(
        ctx.command,
        shell=True,
        cwd=ctx.cwd,
        capture_output=True,
        text=True
    )

    return {
        "output": result.stdout or result.stderr,
        "cwd": ctx.cwd
    }