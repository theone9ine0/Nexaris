class Policy:
    def __init__(self):
        self.rules = []

    def check(self, action: str, context=None) -> bool:
        blocked_actions = ["delete_system", "overwrite_kernel"]

        if action in blocked_actions:
          return False

        return True
    def validate_patch(self, patch: dict) -> bool:
        """
        Basic structural validation for safe patching
        """

        if not isinstance(patch, dict):
            return False

        if "path" not in patch:
            return False

        if not patch.get("changes"):
            return False

        # validate change structure
        for c in patch["changes"]:
            if "find" not in c or "replace" not in c:
                return False

        # 🚫 prevent dangerous path targeting
        blocked = ["kernel/", "system32", ".env"]

        for b in blocked:
            if b in patch["path"]:
                return False

        return True