from sqlalchemy import Column, Integer, String
from .database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_name = Column(String)
    interaction_type = Column(String)

    date = Column(String)
    time = Column(String)

    attendees = Column(String)

    topics = Column(String)

    materials = Column(String)

    samples = Column(String)

    sentiment = Column(String)

    outcome = Column(String)

    follow_up = Column(String)