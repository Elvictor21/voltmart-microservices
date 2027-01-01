
FROM node:22-trixie-slim

# Update installed OS packages to receive available security fixes
RUN apt-get update && \
    apt-get upgrade -y && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy dependency manifests first for better Docker layer caching
COPY package*.json ./

# Update npm, install production dependencies, then remove npm
RUN npm install -g npm@12.2.3 && \
    npm ci --omit=dev && \
    rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/bin/npm \
    /usr/local/bin/npx

# Copy application source code
COPY . .

# Run as a non-root user
USER node

EXPOSE 3000

# Start the application directly with Node.js
CMD ["node", "server.js"]
