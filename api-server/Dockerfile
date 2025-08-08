# Use official Node.js LTS
FROM node:20-alpine

# Create and set workdir
WORKDIR /app

# Install deps
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copy source
COPY src ./src

# Expose port
EXPOSE 3000

# Run the server
CMD ["npm", "start"]
