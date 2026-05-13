from typing import Any, Dict, Optional
from kernel.schemas import KernelPacket, KernelData, PacketType, StatusType

def make_response(
    type_: PacketType,
    data: Dict[str, Any],
    cwd: str = "",
    status: StatusType = "ok",
    meta: Optional[Dict[str, Any]] = None
):
    packet = KernelPacket(
        type=type_,
        status=status,
        cwd=cwd,
        data=KernelData(**data),
        meta=meta or {}
    )

    return packet.model_dump()
