# Node.js REST API with Automated CI/CD

This project is a boilerplate for a Node.js Express REST API, fully integrated with automated testing, Docker containerization, and a GitHub Actions CI/CD pipeline.

## Features

- **Express.js API:** A standard Node API server for serving RESTful endpoints.
- **Automated Testing:** Uses `Jest` and `Supertest` to verify that API endpoints function correctly.
- **Docker Containerization:** Includes a `Dockerfile` and `.dockerignore` for packaging the app into a lightweight, deployable container.
- **GitHub Actions CI/CD:** A single, integrated pipeline that automatically installs dependencies, runs tests, and builds your Docker container on every push to the `main` branch.

## Getting Started Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- Docker Desktop (optional, for containerization)

### Installation

1. Clone or download the repository.
2. Install the Node.js dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the server locally:
```bash
npm start
```
The application will be running on `http://localhost:3000`. 

**Endpoints Overview:**
- `GET /health` : Returns a status payload indicating the server is alive (`{"status": "UP"}`).

### Running Tests

To run the automated test suite locally:
```bash
npm test
```

## Docker

If you have Docker installed and running, you can containerize the application:

1. **Build the image:**
   ```bash
   docker build -t node-api .
   ```
2. **Run the container:**
   ```bash

   
   docker run -d -p 3000:3000 --name node-api-container node-api
   ```
The app will then be available on `http://localhost:3000/health`.

## CI/CD Pipeline

This project employs a GitHub Actions workflow located in `.github/workflows/ci-cd.yml`.

Whenever you push code to the `main` branch (or open a Pull Request against it), GitHub Actions will:
1. Check out your code.
2. Set up the Node.js environment.
3. Install dependencies.
4. Run your Jest test suite to catch any regressions.
5. Attempt to build the Docker image to ensure there are no build-time errors.
6. Simulate a deployment step (which can be configured to push to ECR/GCR/DockerHub based on your infrastructure).
