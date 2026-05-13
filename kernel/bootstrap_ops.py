from kernel.models.op_definition import OpDefinition
from kernel.ops.basics_ops import ls, print_op
from kernel.ops.cd_ops import op_cd # <-- your cd op
# No need to import OpRegistry here

def bootstrap(registry):
    registry.register(OpDefinition(name="ls", handler=ls))
    registry.register(OpDefinition(name="print", handler=print_op))
    registry.register(OpDefinition(name="cd", handler=op_cd))
