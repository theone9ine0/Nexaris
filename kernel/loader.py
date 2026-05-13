from kernel.ops.cd_ops import op_cd
from kernel.ops.ls_ops import op_ls
from kernel.ops.print_ops import op_print

COMMANDS = {
    "cd": {"fn": op_cd},
    "ls": {"fn": op_ls},
    "print": {"fn": op_print},
}
