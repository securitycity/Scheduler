FROM python:3.10

WORKDIR /server

COPY requirements.txt requirements.txt

COPY . .


RUN pip3 install -r requirements.txt

CMD [ "uvicorn", "main:app", "--reload" ]


