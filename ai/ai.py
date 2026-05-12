from ai.llm import get_response

def ai_chat(prompt: str):
    result = get_response(prompt)
    return result or "No AI response"