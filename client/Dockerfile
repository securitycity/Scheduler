FROM node:24.12.0

WORKDIR /src

COPY package*.json .

RUN npm install && npm audit fix --force && npm i react-scripts -g

COPY . .

RUN nodemon start
