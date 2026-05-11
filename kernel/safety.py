def validate_patch(patch):

    if "path" not in patch:
        return False

    if not patch.get("changes"):
        return False

    for c in patch["changes"]:
        if "find" not in c or "replace" not in c:
            return False

    # 🚫 prevent system overwrite attacks
    blocked = ["kernel/", "system32", ".env"]

    for b in blocked:
        if b in patch["path"]:
            return False

    return True