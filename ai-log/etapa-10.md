# Stage 10: AI log

## Tools
- ChatGPT

## Key requests

### 1. MariaDB and Docker
- Asked: How to integrate MariaDB into the Art Gallery project using Docker.
- Got: Guidance on Docker Compose, database schema, environment variables and database connection.
- Changed or rejected: Adapted the database structure to the artwork entity and its categories.

### 2. Backend and database queries
- Asked: How to replace the in-memory artwork data with a MariaDB database.
- Got: Suggestions for SQL queries, database connections, server-side validation and REST routes.
- Changed or rejected: Adapted the backend to the existing artwork fields and application structure.

### 3. Frontend and artwork editing
- Asked: How to implement artwork editing and category selection while preserving the existing gallery design.
- Got: Suggestions for a reusable artwork form, category selection and detail page editing.
- Changed or rejected: Adapted the components to the existing Art Gallery interface and CSS modules.

## What I learned / what did not work
I learned how MariaDB stores data permanently and how Docker manages the database container. I understood the role of primary keys, foreign keys, parameterized SQL queries and JOIN operations. I also learned how the frontend communicates with the database through the Express API and how a form can be reused for both adding and editing artworks.