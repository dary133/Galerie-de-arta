# Stage 11: AI log

## Tools
- ChatGPT

## Key questions

### 1. What is JWT and how does it work?

- **Asked:** What is a JWT token, and how does it maintain an authenticated session?
- **Got:** JWT stands for JSON Web Token. After successful authentication, the backend generates a signed token containing information about the user. The frontend sends this token with subsequent protected requests, and the backend verifies its validity.
- **What I learned:** I understood how JWT allows the backend to identify authenticated users without requiring them to enter their credentials for every request.

### 2. Why is bcrypt used for passwords?

- **Asked:** Why should passwords be hashed using bcrypt instead of being stored directly in the database?
- **Got:** bcrypt converts passwords into hashes using a salt and a configurable computational cost. During authentication, the submitted password is compared with the stored hash.
- **What I learned:** I understood why passwords must not be stored in plain text and how password hashing improves application security.

### 3. What is the purpose of JWT_SECRET?

- **Asked:** What is JWT_SECRET, and why should it be stored in an environment variable?
- **Got:** JWT_SECRET is used to sign and verify JWT tokens. It must remain confidential because someone who obtains the secret could generate fraudulent tokens. Environment variables allow sensitive configuration to be separated from the source code.
- **What I learned:** I understood the importance of protecting authentication secrets and excluding the .env file from GitHub.

### 4. How are backend routes protected?

- **Asked:** How can Express prevent unauthenticated users from accessing protected API routes?
- **Got:** Authentication middleware extracts the JWT from the Authorization header, verifies the token and identifies the authenticated user. Requests without a valid token are rejected with a 401 status code.
- **What I learned:** I understood how middleware can control access to protected backend routes.

### 5. How are artworks associated with individual users?

- **Asked:** How can each artist access and manage only their own artworks?
- **Got:** Each artwork is associated with a user through the user_id column in the database. Backend queries use the authenticated user's ID from req.user.id to retrieve, create, update and delete artworks belonging to that user.
- **What I learned:** I understood how database relationships and ownership validation ensure that users can manage only their own data.

### 6. Why should user_id come from the authenticated user?

- **Asked:** Why should the backend use req.user.id instead of accepting user_id from the request body?
- **Got:** Data submitted by the frontend can be manipulated. Using req.user.id ensures that artwork ownership is determined by the verified identity of the authenticated user rather than by information supplied by the client.
- **What I learned:** I understood why user identity must be established by the backend to prevent unauthorized access and ownership manipulation.

### 7. What is the difference between HTTP status codes 401, 403, 404 and 409?

- **Asked:** What do these HTTP status codes represent in an application with authentication?
- **Got:** The status code 401 indicates missing or invalid authentication, 403 indicates insufficient permissions, 404 indicates that a resource was not found or that its existence is intentionally hidden from an unauthorized user, and 409 indicates a conflict, such as registering with an existing email address.
- **What I learned:** I understood how HTTP status codes communicate authentication, authorization and registration errors.

### 8. How is the authentication session maintained in React?

- **Asked:** How can a user remain authenticated after refreshing the page?
- **Got:** React Context manages authentication information across components. The JWT is stored in localStorage, and the frontend uses the /auth/me endpoint to verify the existing session and retrieve the authenticated user's information after a page refresh.
- **What I learned:** I understood how React Context, localStorage and backend token verification work together to maintain an authentication session.

### 9. Why does ESLint report a state update inside useEffect?

- **Asked:** Why does npm run lint report an error when setPreview is called directly inside useEffect?
- **Got:** Synchronous state updates inside an effect can cause additional renders. State changes related to user actions can be handled directly in event handlers, while asynchronous image loading can update the preview through a FileReader callback.
- **What I learned:** I understood how to manage React state more effectively and avoid unnecessary renders when displaying image previews.

## Conclusion

ChatGPT was used to understand the theoretical concepts behind JWT authentication, password hashing, protected routes, user ownership and session management.

The explanations helped me understand how React and Express manage authenticated sessions, how passwords are securely stored in MariaDB and how backend middleware prevents unauthorized access to user data.

ChatGPT also assisted in implementing the authentication system and resolving an ESLint error related to React state management.