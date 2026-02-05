from typing import List
import strawberry, os, sys
from pydantic import BaseModel

##@strawberry.type
class User(BaseModel):
    id: int
    username: str
    password: str
    location: str
    event: str

