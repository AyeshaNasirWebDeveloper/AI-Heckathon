# Quickstart Guide: AI Robotics Book

This guide will help you set up and run the AI Robotics Book project, including both the FastAPI backend and the Docusaurus frontend.

## 1. Prerequisites

Before you begin, ensure you have the following installed:

*   **Python 3.11+**
*   **Node.js (LTS)** and **npm/yarn**
*   **Git**
*   **Docker** (optional, for Qdrant Cloud local setup)

## 2. Project Setup

### Clone the Repository

```bash
git clone [repository-url]
cd ai-robotics-book
```

### Backend Setup (FastAPI)

Navigate to the `backend/` directory:

```bash
cd backend
```

1.  **Create a virtual environment and install dependencies:**

    ```bash
    python -m venv venv
    ./venv/Scripts/activate  # On Windows
    source venv/bin/activate # On macOS/Linux
    pip install -r requirements.txt
    ```
    (Note: `requirements.txt` will need to be generated later, or you can install `fastapi`, `uvicorn`, `qdrant-client`, `better-auth` manually for now).

2.  **Environment Variables:**

    Create a `.env` file in the `backend/` directory and add necessary environment variables (e.g., Qdrant connection details, authentication secrets).

    ```dotenv
    QDRANT_HOST=...
    QDRANT_API_KEY=...
    AUTH_SECRET_KEY=...
    ```

3.  **Run the Backend Server:**

    ```bash
    uvicorn src.main:app --reload
    ```

    The FastAPI application will be running at `http://127.0.0.1:8000`.

### Frontend Setup (Docusaurus)

Navigate to the `frontend/` directory from the project root:

```bash
cd ../frontend
```

1.  **Install dependencies:**

    ```bash
    npm install # or yarn install
    ```

2.  **Run the Docusaurus Development Server:**

    ```bash
    npm start # or yarn start
    ```

    The Docusaurus site will be running at `http://localhost:3000`.

## 3. Accessing the Application

*   **FastAPI Backend API**: `http://127.0.0.1:8000/docs` (for OpenAPI UI)
*   **Docusaurus Frontend**: `http://localhost:3000`

## 4. Building for Production

### Backend

Follow standard FastAPI deployment practices (e.g., using Gunicorn with Nginx/Traefik, Docker).

### Frontend (for GitHub Pages)

```bash
cd frontend
npm run build # or yarn build
```

This will generate static content in the `build/` directory, ready for deployment to GitHub Pages.
