# Production build
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build && npm prune --omit=dev

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
