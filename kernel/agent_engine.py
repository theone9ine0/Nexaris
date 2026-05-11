from kernel.file_ops import apply_patch
from kernel.safety import validate_patch
from kernel.router import route
from kernel.agent_planner import get_agent_plan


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

        # 🧠 PATCH MODE
        if isinstance(result, dict) and result.get("type") == "patch":

            if validate_patch(result):

                patch_result = apply_patch(
                    result["path"],
                    result.get("changes", [])
                )

                task["steps"].append({
                    "command": cmd,
                    "result": patch_result,
                    "type": "patch"
                })

            else:
                task["steps"].append({
                    "command": cmd,
                    "result": {"error": "invalid patch"},
                    "type": "patch_rejected"
                })

        else:
            task["steps"].append({
                "command": cmd,
                "result": result
            })

    return task