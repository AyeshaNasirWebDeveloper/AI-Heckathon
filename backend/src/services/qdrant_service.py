from qdrant_client import QdrantClient
import os

def get_qdrant_client():
    qdrant_host = os.getenv("QDRANT_HOST")
    qdrant_api_key = os.getenv("QDRANT_API_KEY")

    if not qdrant_host or not qdrant_api_key:
        raise ValueError("QDRANT_HOST and QDRANT_API_KEY environment variables must be set.")

    client = QdrantClient(
        host=qdrant_host,
        api_key=qdrant_api_key,
    )
    return client
