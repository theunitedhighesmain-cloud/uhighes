# AI Automation Help Center (FastAPI)

This microservice provides simple AI utilities for the portal:
- `/classify` — rule-based complaint classification (demo)
- `/suggest` — troubleshooting suggestions
- `/fraud-check` — mock fraud risk scoring

Run locally (recommended inside a virtual environment):

```powershell
cd services/ai_service
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

The front-end `ai-help-center.html` is configured to call this service at port `8001` by default.

This service is a stub for development — replace rule-based logic with real ML models or call external ML endpoints for production.
