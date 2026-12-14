FROM node:latest as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG NEXT_PUBLIC_URL
ARG NEXT_PUBLIC_API
ARG NEXT_PUBLIC_BACKEND_URL
EXPOSE 3000
RUN npm run build
CMD [ "npm","run","start" ]
