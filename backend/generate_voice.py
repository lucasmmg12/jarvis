import os
from openai import OpenAI
from dotenv import load_dotenv

# Load env variables from the parent directory
load_dotenv('../.env')

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

response = client.audio.speech.create(
    model="tts-1",
    voice="onyx",
    input="Hello, sir. Systems are online and fully operational. How may I assist you today?"
)

# Save directly to the frontend's public folder so it can be served by Vite
response.stream_to_file("../frontend/public/jarvis_hello.mp3")
print("Audio generated successfully at frontend/public/jarvis_hello.mp3")
