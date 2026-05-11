# kernel/registry.py

COMMANDS = {}

def command(name: str, description: str = "", category: str = "general"):
    def decorator(fn):

        COMMANDS[name] = {
            "fn": fn,
            "name": name,
            "description": description,
            "category": category
        }

        return fn

    return decorator