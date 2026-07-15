from langchain_core.tools import tool
from .database import SessionLocal
from .models import Interaction

@tool
def search_hcp(hcp_name: str):
    """
    Search all interactions of a Healthcare Professional.
    """

    db = SessionLocal()

    interactions = (
        db.query(Interaction)
        .filter(Interaction.hcp_name.ilike(f"%{hcp_name}%"))
        .all()
    )

    db.close()

    if not interactions:
        return f"No interactions found for {hcp_name}"

    result = []

    for i in interactions:
        result.append({
            "id": i.id,
            "hcp_name": i.hcp_name,
            "interaction_type": i.interaction_type,
            "date": i.date,
            "topics": i.topics,
            "sentiment": i.sentiment,
            "outcome": i.outcome,
            "follow_up": i.follow_up
        })

    return result