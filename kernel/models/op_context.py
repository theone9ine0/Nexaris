from pydantic import BaseModel
from typing import Any

class OpContext(BaseModel):
    cwd: str
    state: Any
