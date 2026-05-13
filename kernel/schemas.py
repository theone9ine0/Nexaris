from pydantic import BaseModel, Field
from typing import Any, Dict, Optional, Literal

PacketType = Literal["terminal", "chat", "system"]
StatusType = Literal["ok", "error", "warning"]

class KernelData(BaseModel):
    trace: Optional[list] = None
    final: Optional[Any] = None
    output: Optional[list] = None

class KernelPacket(BaseModel):
    type: PacketType
    status: StatusType = "ok"
    cwd: str = ""
    data: KernelData
    meta: Dict[str, Any] = Field(default_factory=dict)
