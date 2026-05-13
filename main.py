from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware

from kernel.router import route
from kernel.state import KernelState
from kernel.executor import Executor
from kernel.event_bus import EventBus
from kernel.safety import Policy as policy
from kernel.op_registry import OpRegistry

from kernel.ops.cd_ops import op_cd
from kernel.ops.ls_ops import op_ls
from kernel.ops.print_ops import op_print
from kernel.terminal import run_terminal

import sys

OPS = OpRegistry()
OPS.register("cd", op_cd)
OPS.register("ls", op_ls)
OPS.register("print", op_print)

app = FastAPI()

STATE = KernelState()
event_bus = EventBus()
policy = policy()

STATE.executor = Executor(
    registry=OPS,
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

@app.post("/terminal")
def terminal_route(req: dict):
    command = req.get("command", "")
    result = run_terminal(command, STATE)
    return {
        "cwd": result["cwd"],
        "output": result["output"],
        "status": "done"
    }

print("BOOTING NEXARIS", sys.version)

@app.post("/input")
def input_router(req: dict = Body(...)):
    message = req.get("input", "")
    event = route(message, STATE)

    if STATE.executor is None:
        return {"error": "Executor not initialized"}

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

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)