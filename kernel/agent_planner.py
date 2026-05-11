from ai.llm import get_response
import json

# ---------------- SAFE JSON PARSER ----------------
def safe_json(res):
    if not res:
        return None

    res = res.replace("```json", "").replace("```", "")

    try:
        return json.loads(res)
    except:
        return None


# ---------------- AGENT PLANNER ----------------
def get_agent_plan(task, state):

    prompt = f"""
You are a terminal agent planner.

GOAL:
{task["goal"]}

CURRENT DIRECTORY:
{state.cwd}

RECENT STEPS:
{task["steps"][-5:]}

Return ONLY JSON:
{{
  "type": "command" | "finish",
  "command": "string"
}}
"""

    res = get_response(prompt)

    parsed = safe_json(res)

    if parsed:
        return parsed

    return {"type": "finish", "command": ""}