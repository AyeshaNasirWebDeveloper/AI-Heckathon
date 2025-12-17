from better_auth import Auth
import os

auth_secret_key = os.getenv("AUTH_SECRET_KEY")

if not auth_secret_key:
    raise ValueError("AUTH_SECRET_KEY environment variable must be set.")

auth = Auth(auth_secret_key)

def get_auth_instance():
    return auth
