def analyze_command(command: str):

    command = command.strip()

    if not command:
        return {
            "type": "empty"
        }

    base = command.split(" ")[0]

    return {
        "type": "command",
        "base": base,
        "raw": command
    }