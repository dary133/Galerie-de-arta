# Stage 12: AI log

## Tools

- ChatGPT

## Key questions

### 1. Docker Compose

- **Asked:** How can I run the entire Art Gallery application using a single command?
- **Got:** An explanation of how Docker Compose manages the frontend, backend and MariaDB as three connected services.
- **What I learned:** Docker Compose allows multiple containers to be configured and started together without running each component manually.

### 2. Backend Dockerfile

- **Asked:** How should I create the Dockerfile for the backend?
- **Got:** A Dockerfile using Node.js, npm ci, production dependencies and a non-root user.
- **What I learned:** A Dockerfile defines the environment, dependencies and commands required to run an application inside a container.

### 3. Frontend Dockerfile

- **Asked:** How can I run the React application inside Docker?
- **Got:** A multi-stage Dockerfile that builds the React application using Node.js and serves the generated files using nginx.
- **What I learned:** Multi-stage builds separate the build environment from the production environment and reduce the final image size.

### 4. nginx configuration

- **Asked:** Why is nginx configuration necessary for React Router?
- **Got:** An explanation of the try_files directive and how it redirects unknown file paths to index.html.
- **What I learned:** React Router handles navigation in the browser, so nginx must return index.html when a detail page is accessed directly or refreshed.

### 5. Container networking and CORS

- **Asked:** How do the frontend, backend and database communicate inside Docker?
- **Got:** An explanation of Docker service names, DB_HOST, VITE_API_URL and CORS_ORIGIN.
- **What I learned:** Containers communicate using internal service names, while the browser accesses the backend through localhost and the published port.

### 6. Database connection retries

- **Asked:** What happens if the backend starts before MariaDB is ready?
- **Got:** A retry mechanism in server.js and a healthcheck configuration in Docker Compose.
- **What I learned:** Healthchecks and connection retries help ensure that the backend connects successfully to the database during application startup.

### 7. Environment variables

- **Asked:** How should database credentials, JWT secrets and port numbers be configured in Docker Compose?
- **Got:** An explanation of the root .env file, .env.example and environment variables passed to containers.
- **What I learned:** Sensitive configuration must be separated from source code, while example configuration files provide the values required to start the application.

### 8. Persistent Docker volumes

- **Asked:** How can I prevent database records and uploaded artwork images from disappearing when containers are recreated?
- **Got:** A configuration using separate Docker volumes for MariaDB data and uploaded images.
- **What I learned:** Docker volumes preserve application data independently of the container lifecycle.

### 9. Docker commands and application testing

- **Asked:** How can I verify that all three containers are running and that the application works correctly?
- **Got:** Instructions for using docker compose up --build, docker compose ps, docker compose down and docker compose up -d.
- **What I learned:** Docker Compose commands can be used to build, start, stop and inspect application services.

### 10. Data persistence testing

- **Asked:** How can I verify that artwork data remains after restarting the containers?
- **Got:** Instructions to create a test artwork, stop the containers, restart them and check whether the artwork is still available.
- **What I learned:** Docker volumes preserve database records after stopping and restarting the application. This was confirmed by testing an artwork in Art Gallery.

## Conclusion

During Stage 12, I learned how to containerize a full-stack web application using Docker Compose. I understood how Dockerfiles, multi-stage builds, nginx, container networking, environment variables, healthchecks and persistent volumes work together.

The Art Gallery application was successfully started using Docker Compose, with the frontend, backend and MariaDB running in separate containers. I also verified authentication, detail page navigation and database persistence after restarting the containers.