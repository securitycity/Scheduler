from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

##postgresurl
postgres_url = f'postgresql+psycopg2://cipherx:adijah20@127.0.0.1:5432/schedules'


##database engine
db_engine = create_engine(postgres_url)

##database session
db_session = sessionmaker(bind=db_engine, autoflush=False)

Base = declarative_base()

## database connection
def start_db():
    db = db_session
    try:
        yield db

    finally:
       db.close()
