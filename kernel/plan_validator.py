ALLOWED_OPS = {"cd", "ls", "print"}

def validate_plan(plan: dict):
    errors = []

    if not isinstance(plan, dict):
        return False, {"steps": []}, ["plan must be dict"]

    steps = plan.get("steps")

    if not isinstance(steps, list):
        return False, {"steps": []}, ["steps must be list"]

    cleaned = []

    for i, step in enumerate(steps):
        if not isinstance(step, dict):
            errors.append(f"step {i} invalid")
            continue

        op = step.get("op")
        args = step.get("args")

        if op not in ALLOWED_OPS:
            errors.append(f"invalid op: {op}")
            continue

        cleaned.append({
            "op": op,
            "args": args
        })

    return (len(errors) == 0), {"steps": cleaned}, errors