from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware

from kernel.router import route
from kernel.state import KernelState
from kernel.executor import Executor
from kernel.event_bus import EventBus
from kernel.registry import REGISTRY
from kernel.safety import Policy as policy
import sys

print("BOOTING NEXARIS", sys.version)

app = FastAPI()

STATE = KernelState()
event_bus = EventBus()
policy = policy()

STATE.executor = Executor(
    registry=REGISTRY,
    event_bus=event_bus,
    state=STATE,
    policy=policy
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= SINGLE ENTRY POINT =================

@app.post("/input")
def input_router(req: dict = Body(...)):
    message = req.get("input", "")

    event = route(message, STATE)
    if STATE.executor is None:
        return {"error": "Executor not initialized"}
    # executor only runs structured plans
    if event.get("type") == "plan":
        result = STATE.executor.execute_plan(event["data"])
        return {
            "channel": "system",
            "type": "plan_result",
            "data": result
        }

    return event


@app.get("/")
def home():
    from fastapi.responses import FileResponse
    return FileResponse("frontend/index.html")