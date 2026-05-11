from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from ai.llm import get_response
from kernel.router import route
from kernel.state import KernelState
from kernel.loader import load_commands
from kernel.registry import COMMANDS

import os
import json
import re
# ---------------- INIT ----------------

load_commands()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

STATE = KernelState()


# ---------------- JSON SAFETY ----------------



@app.get("/favicon.ico")
def favicon():
    return FileResponse("frontend/favicon.ico")
@app.get("/fs/tree")
def fs_tree():
    import os

    def scan(path, depth=2):
        if depth == 0:
            return []

        try:
            items = os.listdir(path)
        except:
            return []

        result = []

        for item in items:
            full = os.path.join(path, item)

            if os.path.isdir(full):
                result.append({
                    "type": "folder",
                    "name": item,
                    "children": scan(full, depth - 1)
                })
            else:
                result.append({
                    "type": "file",
                    "name": item
                })

        return result

    return {
        "cwd": STATE.cwd,
        "tree": scan(STATE.cwd, 2)
    }
def get_fs_snapshot(state, depth=2):
    """
    Lightweight view of current directory for AI context
    """

    cwd = state.cwd

    def scan(path, d):
        if d == 0:
            return []

        try:
            items = os.listdir(path)
        except:
            return []

        result = []

        for item in items:
            full = os.path.join(path, item)

            if os.path.isdir(full):
                result.append({
                    "type": "folder",
                    "name": item,
                    "children": scan(full, d - 1)
                })
            else:
                result.append({
                    "type": "file",
                    "name": item
                })

        return result

    return {
        "cwd": cwd,
        "tree": scan(cwd, depth)
    }
def extract_json(text):
    if not isinstance(text, str):
        return None

    text = text.replace("```json", "").replace("```", "")

    match = re.search(r"\{.*\}", text, re.DOTALL)

    if not match:
        return None

    try:
        return json.loads(match.group(0))
    except:
        return None


def safe_llm_output(x):
    if x is None:
        return ""
    return str(x)


# ---------------- PALETTE ----------------

@app.get("/palette")
def palette():
    return {
        "commands": [
            {
                "name": name,
                "description": cmd["description"],
                "category": cmd["category"]
            }
            for name, cmd in COMMANDS.items()
        ]
    }


def score(query: str, text: str) -> int:
    query = query.lower().strip()
    text = text.lower().strip()

    if not query:
        return 1
    if query == text:
        return 100
    if text.startswith(query):
        return 80
    if query in text:
        return 50

    return sum(1 for c in query if c in text)


@app.get("/palette/search")
def palette_search(q: str = ""):
    groups = {}

    for name, cmd in COMMANDS.items():
        s = score(q, name + " " + cmd["description"])

        if s <= 0:
            continue

        category = cmd["category"]

        if category not in groups:
            groups[category] = []

        groups[category].append({
            "name": name,
            "description": cmd["description"],
            "score": s
        })

    for k in groups:
        groups[k] = sorted(groups[k], key=lambda x: x["score"], reverse=True)

    return {"groups": groups}


# ---------------- FRONTEND ----------------

@app.get("/")
def home():
    return FileResponse("frontend/index.html")


# ---------------- CHAT ----------------

@app.post("/chat")
def chat(req: dict = Body(...)):
    return {
        "response": get_response(req["message"])
    }


# ---------------- TERMINAL ----------------

@app.post("/terminal")
def terminal(payload: dict = Body(...)):
    command = payload.get("command", "")

    result = route(command, STATE)

    return {
        "output": result.get("output"),
        "cwd": STATE.cwd   # 🔥 ALWAYS SOURCE OF TRUTH
    }
# ---------------- FILE SYSTEM ----------------

@app.get("/file")
def read_file(path: str = ""):
    full = os.path.join(os.getcwd(), path)

    if not os.path.exists(full):
        return {"error": "File not found"}

    if os.path.isdir(full):
        return {"error": "Is directory"}

    with open(full, "r", encoding="utf-8") as f:
        return {
            "path": path,
            "content": f.read()
        }


@app.post("/file")
def write_file(req: dict = Body(...)):
    full = os.path.join(os.getcwd(), req["path"])

    os.makedirs(os.path.dirname(full), exist_ok=True)

    with open(full, "w", encoding="utf-8") as f:
        f.write(req.get("content", ""))

    return {"status": "saved"}

# ---------------- AGENT SYSTEM ----------------

def get_agent_plan(task, state):
    fs = get_fs_snapshot(state)

    prompt = f"""
You are a terminal AI operating inside a filesystem.

GOAL:
{task["goal"]}

CURRENT DIRECTORY:
{state.cwd}

FILESYSTEM SNAPSHOT:
{json.dumps(fs, indent=2)}

RECENT STEPS:
{json.dumps(task["steps"][-5:], indent=2)}

Return ONLY JSON:
{{
  "type": "command" | "finish",
  "command": "string"
}}
"""

    response = get_response(prompt)

    parsed = extract_json(str(response))

    if parsed:
        return parsed

    return {"type": "finish", "command": ""}
    response = get_response(prompt)

    parsed = extract_json(str(response))

    if parsed:
        return parsed

    return {"type": "finish", "command": ""}

    response = get_response(prompt)

    if not response:
        return {"type": "finish", "command": ""}

    parsed = extract_json(safe_llm_output(response))

    if parsed:
        return parsed

    return {
        "type": "finish",
        "command": ""
    }


def run_agent_loop(task, state):

    max_steps = 8

    for _ in range(max_steps):

        plan = get_agent_plan(task, state)

        if plan.get("type") == "finish":
            task["status"] = "done"
            break

        cmd = plan.get("command", "").strip()

        if not cmd:
            break

        result = route(cmd, state)

        task["steps"].append({
            "command": cmd,
            "result": result
        })

        task["last_result"] = result

    return task


@app.post("/agent/run")
def agent_run(payload: dict = Body(...)):

    goal = payload["goal"]

    task = {
        "goal": goal,
        "steps": [],
        "status": "running"
    }

    return run_agent_loop(task, STATE)