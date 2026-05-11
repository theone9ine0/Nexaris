from llm import get_response

def ai_chat(prompt: str):
    if not isinstance(prompt, str):
        return "Invalid prompt"

    return get_response(prompt)