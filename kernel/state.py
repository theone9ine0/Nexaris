import os
from kernel.vfs import VirtualFileSystem


class KernelState:

    def __init__(self):

        root = os.getcwd()

        self.vfs = VirtualFileSystem(root)

        self.history = []

        self.cwd = root   # 🔥 IMPORTANT: backend must track cwd too

    @property
    def cwd(self):
        return self.vfs.cwd

    @cwd.setter
    def cwd(self, value):
        self.vfs.cwd = value