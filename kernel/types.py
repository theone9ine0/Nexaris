from typing import Any, Dict, Callable, Optional, Literal
from dataclasses import dataclass

# -----------------------------
# Packet / Runtime Types
# -----------------------------

PacketType = Literal["terminal", "chat", "system"]
StatusType = Literal["ok", "error", "warning"]


# -----------------------------
# Kernel Execution Context
# -----------------------------

@dataclass
class OpContext:
    """
    Execution context passed into all operations.
    Replaces global state coupling.
    """
    state: Dict[str, Any]
    cwd: str = ""
    meta: Optional[Dict[str, Any]] = None


# -----------------------------
# Operation Result
# -----------------------------

@dataclass
class OpResult:
    """
    Standardized output of an operation.
    """
    data: Dict[str, Any]
    status: StatusType = "ok"
    meta: Optional[Dict[str, Any]] = None


# -----------------------------
# Operation Definition
# -----------------------------

OpDefinition = Callable[[OpContext, Dict[str, Any]], OpResult]