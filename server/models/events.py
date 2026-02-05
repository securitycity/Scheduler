from postgres import Base, db_engine
from sqlalchemy import TIMESTAMP, func
from sqlalchemy.orm import Mapped, mapped_column
from datetime import datetime


class Event(Base):
    __tablename__ = "Events"
    
    id: Mapped[int]= mapped_column(primary_key=True, autoincrement=True, nullable=False )
    user: Mapped[str] = mapped_column(nullable=False)
    Location: Mapped[str] = mapped_column(nullable=False)
    event: Mapped[str] = mapped_column(nullable=False)
    time: Mapped[datetime] = mapped_column(TIMESTAMP(timezone=True), nullable=False)


##eventsdb = EventQUERY.metadata.create_all(bind=db_engine)

