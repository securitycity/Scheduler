import os, sys
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from postgres import start_db, db_session, db_engine
from sqlalchemy.orm import Session


paths = [
    os.path.abspath(os.path.join(os.path.dirname(__file__), "models")),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "schemas")),
    #os.path.abspath(os.path.join(os.path.dirname(__file__), '..', "models"))
]

for i in paths:
    if i not in sys.path:
        sys.path.insert(0, i)


import models
import user_schema as User
import event_schema as Event


models.Base.metadata.create_all(db_engine)


app = FastAPI()


app.add_middleware(
	CORSMiddleware,
	allow_origins=["http://localhost:8000", "ws://localhost:4000"],
	allow_methods=["*"],
)


with open("postevent.txt", "r") as post:
	postin = post.readlines()

with open("postuser.txt", "r") as postuser:
	postinu = postuser.readlines()

def db_init():
    db = db_session()
    db_count = db.query(models.Event).count
    user_count = db.query(models.User).count
    try:
        if db_count == 0:
            for event in postin:
                db.add(models.Event(**event.model_dump()))
                db.commit()
    except Exception as e:
        return print(f'Internal Error!! {e}')
    try:
        if user_count == 0:
            for user in postinu:
                db.add(models.User(**user.model_dump()))
                db.commit()
    except Exception as e:
        return print(f'User Internal Error!! {e}')

db_init()

@app.get("/")
def get_home():
    return()



@app.get("/events/{id}")
def get_event(id: int, db: Session=Depends(start_db)):
    try:
        db_query = db.query(models.Event).filter(models.Event.id == id).first()
        db.commit()
        return event
    except Exception as e:
        return (f'Error: {e}')



@app.get("/events")
def get_events(db: Session=Depends(start_db)):
    try:
        db_query = db.query(models.Event).all()
        return db_query

    except Exception as e:
        return (f'<h2>Error: {e}</h2>')



@app.post("/events")
def add_event(db: Session=Depends(start_db)):

   try:
       db.add(models.Event(**event.model_dump()))
       db.commit()
       return (f'<h2>Event Added</h2>')
   except Exception as e:
            return (f'<h2>Error: {e} </h2>')
   return event


@app.put("/events/{id}")
def update_event(id: int, db: Session=Depends(start_db)):
    db_event = db.query(models.Event).filter(models.Event.id == id).first()
    if db_event:
        db_event.eventname = event.eventname
        db_event.username = event.username
        db_event.eventlocation = event.eventlocation
        db_event.eventtime = event.eventtime
        db.commit()

        return (f'<h2>Event Updated </h2>')
    return ("Error:")


@app.delete("/events/{id}")
def delete_event(id: int,db: Session = Depends(start_db)):
    db_delete = db.query(models.Event).filter(models.Event.id == id).first()
    try:
        if db_delete:
            db.delete(db_delete)
            db.commit()
            return (f'<h2> Event Deleted </h2>')
    except Exception as e:
            return (f'<h2> Event Not Found <h2>')


