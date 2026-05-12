import os
from kernel.vfs import VirtualFileSystem
from typing import Optional
from kernel.executor import Executor


class KernelState:

    def __init__(self):
        self.executor: Optional[Executor] = None
        root = os.getcwd()

        self.vfs = VirtualFileSystem(root)
        self.executor = None
        self.history = []

        # initialize cwd through vfs only
        self.vfs.cwd = root

    @property
    def cwd(self):
        return self.vfs.cwd

    @cwd.setter
    def cwd(self, value):
        self.vfs.cwd = value