from typing import Callable, Any
from pydantic import BaseModel

class OpDefinition(BaseModel):
    name: str
    handler: Callable[[Any, Any], Any]
