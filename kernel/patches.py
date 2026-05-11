# tools/patches.py

import os

BASE_DIR = os.getcwd()

def apply_patch(patch):
    path = patch.get("path")
    action = patch.get("action")
    content = patch.get("content", "")

    full_path = os.path.join(BASE_DIR, path)

    # safety guard
    if not full_path.startswith(BASE_DIR):
        return {"error": "Unsafe path blocked"}

    if action == "replace":
        os.makedirs(os.path.dirname(full_path), exist_ok=True)

        with open(full_path, "w", encoding="utf-8") as f:
            f.write(content)

        return {"status": "patched", "path": path}

    return {"error": "Unknown action"}