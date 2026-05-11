from kernel.registry import COMMANDS, command


@command("help", description="Show available commands or details about a command", category="system")
def help_cmd(ctx):
    parts = ctx.command.split(" ", 1)

    # ---------------- HELP FOR SINGLE COMMAND ----------------
    if len(parts) > 1:
        name = parts[1].strip()
        cmd = COMMANDS.get(name)

        if not cmd:
            return {
                "output": f"Command '{name}' not found.",
                "cwd": ctx.cwd
            }

        return {
            "output": (
                f"📌 {name}\n"
                f"Category: {cmd['category']}\n"
                f"Description: {cmd['description']}"
            ),
            "cwd": ctx.cwd
        }

    # ---------------- FULL HELP LIST ----------------
    lines = ["Available commands:\n"]

    for name, cmd in COMMANDS.items():
        lines.append(
            f"• {name} — {cmd['description']} ({cmd['category']})"
        )

    return {
        "output": "\n".join(lines),
        "cwd": ctx.cwd
    }