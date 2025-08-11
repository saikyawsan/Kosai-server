# Base image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# A wildcard is used to ensure both package.json AND package-lock.json are copied
COPY package*.json ./

# Install app dependencies
RUN npm install

# Copy app source
COPY . .

# Build TypeScript
RUN npm run build

# Expose port and start app
EXPOSE 3001
CMD [ "npm", "start" ]
