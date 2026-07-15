from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_core.messages import SystemMessage, HumanMessage

from .database import Base, engine, SessionLocal
from .models import Interaction
from .graph import llm, SYSTEM_PROMPT

import json

# ------------------------------------
# Create Database Tables
# ------------------------------------
Base.metadata.create_all(bind=engine)

# ------------------------------------
# FastAPI App
# ------------------------------------
app = FastAPI(
    title="AI-First CRM Backend",
    version="2.0.0"
)

# ------------------------------------
# CORS
# ------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------------
# Request Models
# ------------------------------------

class ChatRequest(BaseModel):
    message: str


class UpdateInteraction(BaseModel):
    hcp_name: str = ""
    interaction_type: str = ""
    date: str = ""
    time: str = ""
    attendees: str = ""
    topics: str = ""
    materials: str = ""
    samples: str = ""
    sentiment: str = ""
    outcome: str = ""
    follow_up: str = ""


# ------------------------------------
# Root
# ------------------------------------
@app.get("/")
def root():
    return {
        "status": "success",
        "message": "AI CRM Backend Running 🚀"
    }


# ------------------------------------
# AI Health Check
# ------------------------------------
@app.get("/ai")
def ai():

    response = llm.invoke([
        HumanMessage(content="Say hello in one sentence.")
    ])

    return {
        "response": response.content
    }


# ------------------------------------
# Tool 1 : Log Interaction
# ------------------------------------
@app.post("/chat")
def chat(request: ChatRequest):

    response = llm.invoke([
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=request.message)
    ])

    try:

        data = json.loads(response.content)

        db = SessionLocal()

        interaction = Interaction(
            hcp_name=data.get("hcp_name", ""),
            interaction_type=data.get("interaction_type", ""),
            date=data.get("date", ""),
            time=data.get("time", ""),
            attendees=data.get("attendees", ""),
            topics=data.get("topics", ""),
            materials=data.get("materials", ""),
            samples=data.get("samples", ""),
            sentiment=data.get("sentiment", ""),
            outcome=data.get("outcome", ""),
            follow_up=data.get("follow_up", "")
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)

        result = {
            "id": interaction.id,
            "hcp_name": interaction.hcp_name,
            "interaction_type": interaction.interaction_type,
            "date": interaction.date,
            "time": interaction.time,
            "attendees": interaction.attendees,
            "topics": interaction.topics,
            "materials": interaction.materials,
            "samples": interaction.samples,
            "sentiment": interaction.sentiment,
            "outcome": interaction.outcome,
            "follow_up": interaction.follow_up
        }

        db.close()

        return result

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }


# ------------------------------------
# Get All Interactions
# ------------------------------------
@app.get("/interactions")
def get_interactions():

    db = SessionLocal()

    interactions = db.query(Interaction).all()

    db.close()

    return interactions


# ------------------------------------
# Tool 2 : Search HCP
# ------------------------------------
@app.get("/search")
def search_interactions(hcp_name: str = Query(...)):

    db = SessionLocal()

    interactions = (
        db.query(Interaction)
        .filter(Interaction.hcp_name.ilike(f"%{hcp_name}%"))
        .all()
    )

    db.close()

    if not interactions:
        return {
            "count": 0,
            "data": []
        }

    result = []

    for i in interactions:

        result.append({

            "id": i.id,
            "hcp_name": i.hcp_name,
            "interaction_type": i.interaction_type,
            "date": i.date,
            "time": i.time,
            "attendees": i.attendees,
            "topics": i.topics,
            "materials": i.materials,
            "samples": i.samples,
            "sentiment": i.sentiment,
            "outcome": i.outcome,
            "follow_up": i.follow_up

        })

    return {
        "count": len(result),
        "data": result
    }


# ------------------------------------
# Tool 3 : Edit Interaction
# ------------------------------------
@app.put("/interaction/{interaction_id}")
def update_interaction(interaction_id: int, updated: UpdateInteraction):

    db = SessionLocal()

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if interaction is None:
        db.close()
        raise HTTPException(status_code=404, detail="Interaction not found")

    update_data = updated.model_dump(exclude_unset=True)

    for key, value in update_data.items():

        if value != "":
            setattr(interaction, key, value)

    db.commit()
    db.refresh(interaction)

    db.close()

    return {
        "message": "Interaction updated successfully",
        "interaction": interaction
    }
# ------------------------------------
# Tool 4 : Summarize Interaction
# ------------------------------------
@app.get("/summary/{interaction_id}")
def summarize_interaction(interaction_id: int):

    db = SessionLocal()

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    db.close()

    if interaction is None:
        raise HTTPException(status_code=404, detail="Interaction not found")

    prompt = f"""
Summarize the following HCP interaction in 3-4 professional sentences.

HCP Name: {interaction.hcp_name}
Interaction Type: {interaction.interaction_type}
Topics: {interaction.topics}
Materials: {interaction.materials}
Sentiment: {interaction.sentiment}
Outcome: {interaction.outcome}
Follow-up: {interaction.follow_up}
"""

    response = llm.invoke([
        HumanMessage(content=prompt)
    ])

    return {
        "interaction_id": interaction.id,
        "summary": response.content
    }
# ------------------------------------
# Tool 5 : Recommend Follow-up
# ------------------------------------
@app.get("/recommendation/{interaction_id}")
def recommend_followup(interaction_id: int):

    db = SessionLocal()

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    db.close()

    if interaction is None:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    prompt = f"""
You are an expert Pharmaceutical CRM Assistant.

Based on the interaction below, recommend 3 professional follow-up actions.

HCP Name: {interaction.hcp_name}
Interaction Type: {interaction.interaction_type}
Topics: {interaction.topics}
Materials Shared: {interaction.materials}
Sentiment: {interaction.sentiment}
Outcome: {interaction.outcome}

Return ONLY JSON.

{{
    "follow_up_actions":[
        "...",
        "...",
        "..."
    ]
}}
"""

    response = llm.invoke([
        HumanMessage(content=prompt)
    ])

    try:
        return json.loads(response.content)

    except Exception:
        return {
            "recommendation": response.content
        }
    