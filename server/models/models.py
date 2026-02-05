from postgres import db_engine
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import func, TIMESTAMP, Integer, String, Column, Float
from datetime import datetime
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class User(Base):
    __tablename__ = "Users"

    id = Column(Integer, primary_key=True, autoincrement=True, nullable=False )
    Username = Column(String, nullable=False)
    Password = Column(String, nullable=False)
    Location = Column(String, nullable=False)
    Time = Column(TIMESTAMP(timezone=True), nullable=False)



class Event(Base):
    __tablename__ = "Events"

    id = Column(Integer, primary_key=True, autoincrement=True, nullable=False )
    username  = Column(String, nullable=False)
    eventlocation = Column(String, nullable=False)
    eventname = Column(String, nullable=False)
    eventtime = Column(TIMESTAMP(timezone=True), nullable=False)





















##userdb = UserQUERY.metadata.create_all(bind=db_engine)
