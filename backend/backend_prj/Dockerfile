FROM node:latest
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
ARG KEY
ARG URL
ARG FRONTEND_URL

RUN npm run build
CMD ["npm","run","start"]
