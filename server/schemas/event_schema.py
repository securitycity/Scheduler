from typing import List
import strawberry, os, sys
from pydantic import BaseModel

##@strawberry.type
class Event(BaseModel):
    id: int
    eventname: str
    eventlocation: str
    username: str
    eventtime: str


