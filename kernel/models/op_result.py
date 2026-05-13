from typing import Any, Optional, List
from pydantic import BaseModel, Field

class OpResult(BaseModel):
    status: str
    cwd: str
    output: List[Any] = Field(default_factory=list)
    error: Optional[str] = None
