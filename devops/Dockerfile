FROM node:trixie

WORKDIR /opt/services/kyrgyz-expo/kyrgyz-expo_frontend

COPY package*.json .

RUN npm install
RUN npm install react@latest react-dom@latest


COPY . .
