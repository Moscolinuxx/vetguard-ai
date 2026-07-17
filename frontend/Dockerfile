FROM node:20-alpine
WORKDIR /app
COPY package.json .npmrc ./
RUN npm install --no-audit --no-fund --package-lock=false
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start"]
