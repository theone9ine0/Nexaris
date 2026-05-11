import os

def read_file(path):
    if not os.path.exists(path):
        return None

    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def write_file(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)

    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def apply_patch(path, changes):
    content = read_file(path)

    if content is None:
        return {"error": "file_not_found"}

    for change in changes:

        if change["type"] == "replace":
            content = content.replace(
                change["find"],
                change["replace"]
            )

    write_file(path, content)

    return {
        "status": "patched",
        "path": path
    }