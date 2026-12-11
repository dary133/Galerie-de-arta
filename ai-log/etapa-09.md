
# Stage 9: AI log

## Tools
- ChatGPT

## Key questions

### 1. What is the difference between json-server and Express?

- **Asked:** What is the difference between json-server and Express, and why is Express used to create a backend?
- **Got:** json-server simulates a REST API using a JSON file, while Express allows developers to create their own backend, define routes, validate data and control HTTP responses.
- **What I learned:** I understood the difference between a simulated API and a custom backend.

### 2. What is the difference between frontend and backend?

- **Asked:** How do the frontend and backend communicate, and what is the role of each part?
- **Got:** The frontend manages the user interface, while the backend processes requests, manages data and returns responses. Communication between them takes place through HTTP requests.
- **What I learned:** I understood how React and Express work together in a web application.

### 3. Why are app.js and server.js separate?

- **Asked:** Why is the Express application configured in app.js and started in server.js?
- **Got:** The app.js file contains the application configuration, middleware, routes and error handling. The server.js file starts the server on a specified port. Separating them improves organization and makes testing easier.
- **What I learned:** I understood why separating application configuration from server initialization is useful.

### 4. What is middleware in Express?

- **Asked:** What is middleware, and what is the purpose of express.json()?
- **Got:** Middleware processes HTTP requests before they reach the final route handler. The express.json() middleware converts incoming JSON request bodies into JavaScript objects that can be accessed through req.body.
- **What I learned:** I understood how Express processes incoming requests and makes their data available to route handlers.

### 5. How does CORS work?

- **Asked:** Why is CORS necessary when the frontend and backend run on different ports?
- **Got:** Browsers apply security restrictions to requests between different origins. CORS allows the Express backend on port 3001 to authorize requests from the React frontend on port 5173.
- **What I learned:** I understood how CORS enables communication between the frontend and backend running on different origins.

### 6. How do REST API methods work?

- **Asked:** What is the difference between GET, POST, PATCH and DELETE requests?
- **Got:** GET retrieves existing data, POST creates a new resource, PATCH updates specific fields of an existing resource and DELETE removes a resource.
- **What I learned:** I understood how HTTP methods correspond to the operations used to manage artworks.

### 7. Why is server-side validation necessary?

- **Asked:** Why should data be validated on the backend if the frontend already contains validation?
- **Got:** Frontend validation can be bypassed by sending requests directly to the API. Server-side validation ensures that invalid data is rejected regardless of how the request was submitted.
- **What I learned:** I understood why validation must also be performed on the server and how it protects data integrity.

### 8. What do HTTP status codes represent?

- **Asked:** What is the meaning of the HTTP status codes returned by the Express backend?
- **Got:** The status code 200 indicates a successful request, 201 indicates successful resource creation, 204 indicates success without a response body, 400 indicates an invalid request and 404 indicates that a resource or route was not found.
- **What I learned:** I understood how HTTP status codes communicate the result of an API request.

### 9. How can REST API endpoints be tested?

- **Asked:** How can GET, POST, PATCH and DELETE requests be tested directly from the terminal?
- **Got:** The curl command can send HTTP requests to API endpoints. Different options allow the HTTP method, headers and request body to be specified. The response can then be checked to verify the returned data and status code.
- **What I learned:** I understood how to test backend functionality independently of the React interface.

### 10. Why are data changes lost when the server restarts?

- **Asked:** Why does an artwork added through the API disappear after restarting the Express server?
- **Got:** During Stage 9, artworks are stored in a JavaScript array in the server's memory. When the server restarts, the array is initialized again with its original data. A database is needed to store changes permanently.
- **What I learned:** I understood the difference between temporary in-memory storage and persistent database storage.

### 11. How are backend errors displayed in the frontend?

- **Asked:** How can the React application display the actual error message returned by the Express backend?
- **Got:** The frontend can check whether an HTTP response was successful using res.ok. If the request fails, it can read the JSON response and extract the error message returned by the backend.
- **What I learned:** I understood how backend validation messages can be communicated to the user through the frontend.

### 12. What is the purpose of npm audit?

- **Asked:** What does npm audit check, and how can detected vulnerabilities be fixed?
- **Got:** npm audit checks project dependencies for known security vulnerabilities. The npm audit fix command applies available dependency fixes. The application should be tested again after updating its dependencies.
- **What I learned:** I understood the importance of checking dependency security and verifying that the application still works after updates.

## Conclusion

ChatGPT was used to understand the theoretical concepts behind Node.js, Express, REST API routes, middleware, CORS, server-side validation, HTTP status codes and temporary data storage.

The explanations helped me understand how the frontend communicates with a custom backend, how API requests are processed and validated, and how backend functionality can be tested independently of the user interface.

ChatGPT also assisted in implementing and testing the Express backend and resolving dependency vulnerabilities.
