from pydantic import BaseModel
from typing import Any, Dict, Optional, Literal


PacketType = Literal[
    "terminal",
    "chat",
    "system"
]

StatusType = Literal[
    "ok",
    "error",
    "warning"
]


class KernelData(BaseModel):

    trace: Optional[list] = None

    final: Optional[Any] = None

    output: Optional[list] = None

    errors: Optional[list] = None


class KernelPacket(BaseModel):

    type: PacketType

    status: StatusType = "ok"

    cwd: str = ""

    data: KernelData

    meta: Dict[str, Any] = {}