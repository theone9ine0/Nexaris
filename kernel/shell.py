import subprocess

def run_shell(command: str, ctx):

    try:
        result = subprocess.run(
            command,
            cwd=ctx.cwd,
            shell=True,
            capture_output=True,
            text=True
        )

        output = result.stdout or result.stderr

        return {
            "output": output,
            "cwd": ctx.cwd,
            "status": "done"
        }

    except Exception as e:
        return {
            "output": f"Shell Error: {str(e)}",
            "cwd": ctx.cwd,
            "status": "error"
        }