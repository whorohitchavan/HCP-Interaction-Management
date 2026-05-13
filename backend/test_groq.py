print("TEST STARTED")

from app.agents.llm import llm

print("LLM IMPORTED")

try:
    response = llm.invoke("Hello AI")

    print("RESPONSE:")
    print(response.content)

except Exception as e:
    print("ERROR:")
    print(e)