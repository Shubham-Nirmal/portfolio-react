# Use the Node.js 20 image as base
FROM node:20

# Set the working directory inside the container
WORKDIR /app

# Copy the local files into the container
COPY . .

# Install dependencies
RUN npm install

# Expose the port Vite uses (or your app)
EXPOSE 5173

# Start the development server
CMD ["npm", "run", "dev"]

# Alternatively for production:
# CMD ["npm", "run", "start"]
