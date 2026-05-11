import os


class VirtualFileSystem:

    def __init__(self, root):
        self.root = os.path.abspath(root)
        self.cwd = self.root

    # ---------------- RESOLVE ----------------

    def resolve(self, path=""):

        if not path:
            return self.cwd

        if os.path.isabs(path):
            full = path
        else:
            full = os.path.join(self.cwd, path)

        full = os.path.abspath(full)

        # 🔒 sandbox protection
        if not full.startswith(self.root):
            raise Exception("Access denied outside virtual root")

        return full

    # ---------------- CD ----------------

    def cd(self, path):

        target = self.resolve(path)

        if not os.path.isdir(target):
            raise Exception("Directory not found")

        self.cwd = target

        return self.cwd

    # ---------------- LS ----------------

    def ls(self, path=""):

        target = self.resolve(path)

        return os.listdir(target)