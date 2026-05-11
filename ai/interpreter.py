def interpret_result(command, result):

    output = result.get("output", "")

    hints = []

    lower = output.lower()

    if "not recognized" in lower:
        hints.append("Command may not exist or is not installed.")

    if "no such file" in lower:
        hints.append("File or directory does not exist.")

    if "permission denied" in lower:
        hints.append("Permission issue detected.")

    if "git" in command and "authentication" in lower:
        hints.append("Git authentication issue detected.")

    result["ai_hints"] = hints

    return result