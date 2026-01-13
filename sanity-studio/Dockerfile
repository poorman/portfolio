FROM node:20-alpine

WORKDIR /app

# Accept build arguments
ARG SANITY_STUDIO_PROJECT_ID
ARG SANITY_STUDIO_DATASET=production

# Set as environment variables for build
ENV SANITY_STUDIO_PROJECT_ID=${SANITY_STUDIO_PROJECT_ID}
ENV SANITY_STUDIO_DATASET=${SANITY_STUDIO_DATASET}

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Build the Sanity Studio with environment variables
RUN npm run build

# Install a simple HTTP server
RUN npm install -g serve

# Expose port 3333 
EXPOSE 3333

# Serve the built static files
CMD ["serve", "-s", "dist", "-l", "3333", "--no-request-logging"]

