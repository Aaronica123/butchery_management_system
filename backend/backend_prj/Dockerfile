FROM node:latest
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
RUN npm install
RUN npm run build
CMD ["npm","run","start"]
