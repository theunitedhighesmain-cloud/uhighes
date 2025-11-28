"""
AI Automation Help Center (FastAPI)
Provides simple classification, suggestion and fraud-check endpoints.
This is an opinionated, mock implementation intended for integration and testing.
Run: python -m uvicorn main:app --host 0.0.0.0 --port 8001
"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import re
import random

app = FastAPI(title="AI Automation Help Center", version="0.1")


class TextIn(BaseModel):
    text: str


@app.get("/health")
def health():
    return {"status":"ok"}


@app.post("/classify")
def classify(payload: TextIn):
    text = payload.text.lower()
    # Very simple rule-based classification for demo purposes
    if "billing" in text or "payment" in text or "charge" in text:
        cat = "Billing / Subscription"
    elif "login" in text or "otp" in text or "password" in text:
        cat = "Account Access Problem"
    elif "error" in text or "exception" in text or "crash" in text:
        cat = "Custom Software Issue"
    elif "bot" in text or "ai" in text or "assistant" in text:
        cat = "AI Bot Issue"
    elif "fraud" in text or "unauthor" in text or "scam" in text:
        cat = "Fraud / Misuse"
    else:
        cat = "General Inquiry"
    return {"category": cat}


@app.post("/suggest")
def suggest(payload: TextIn):
    text = payload.text.lower()
    suggestions = []
    # Simple heuristics to provide troubleshooting steps
    if "bot" in text or "ai" in text:
        suggestions = [
            "Restart the bot service or refresh the session.",
            "Provide an example of the incorrect reply and timestamp.",
            "Check the conversation context and recent updates to the model."
        ]
    elif "payment" in text or "billing" in text:
        suggestions = [
            "Confirm payment reference and bank transaction status.",
            "Verify the subscription status in the billing portal.",
            "If charged incorrectly, submit a Refund Request category complaint."
        ]
    elif "login" in text or "otp" in text:
        suggestions = [
            "Confirm phone number and email are correct.",
            "Check spam/junk folder for one-time codes.",
            "Try clearing browser cache or using private mode."
        ]
    else:
        suggestions = ["Collect logs, screenshots, and timestamps. Submit full details via the complaint form."]
    return {"suggestions": suggestions}


@app.post("/fraud-check")
def fraud_check(payload: TextIn):
    text = payload.text.lower()
    score = 0.0
    # Mock scoring rules
    if re.search(r"\b(pay|transfer|transaction|account)\b", text):
        score += 0.2
    if re.search(r"\b(refund|wrong charge|unauthor|scam|fraud)\b", text):
        score += 0.5
    # suspicious patterns (repeated phone numbers, emails) -> add more weight
    if len(re.findall(r"\d{7,}", text)) > 1:
        score += 0.2
    score = min(1.0, round(score + random.uniform(-0.05, 0.05), 2))
    return {"score": score, "interpretation": "low" if score<0.3 else ("medium" if score<0.7 else "high")}
