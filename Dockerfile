
# Use lightweight Node.js runtime
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source
COPY src/ ./src/

# Run application as non-root user
USER node

# Document application port
EXPOSE 3000

# Start application
CMD ["node", "src/server.js"]
