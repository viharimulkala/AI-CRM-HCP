from langgraph.prebuilt import create_react_agent

from .graph import llm

from .tools import (
    search_hcp,
    edit_interaction,
    summarize_interaction,
    recommend_followup
)

agent = create_react_agent(
    model=llm,
    tools=[
        search_hcp,
        edit_interaction,
        summarize_interaction,
        recommend_followup
    ]
)