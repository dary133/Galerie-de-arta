
# Stage 8: AI log

## Tools
- ChatGPT

## Key questions

### 1. How does React Router work?

- **Asked:** How does React Router allow navigation between different pages without reloading the entire website?
- **Got:** React Router uses client-side routing. It changes the displayed React component based on the URL without requesting a completely new HTML page from the server.
- **What I learned:** I understood the difference between traditional page navigation and navigation in a React single-page application.

### 2. What is the difference between BrowserRouter, Routes and Route?

- **Asked:** What is the role of BrowserRouter, Routes and Route, and how do they work together?
- **Got:** BrowserRouter manages navigation using the browser's URL. Routes selects the matching route, while Route defines the component that should be displayed for a specific path.
- **What I learned:** I understood how React Router connects URLs to React components.

### 3. How do Link and NavLink work?

- **Asked:** What is the difference between Link and NavLink in React Router?
- **Got:** Link is used to navigate between routes without a full page reload. NavLink works similarly but also provides information about whether its route is currently active.
- **What I learned:** I understood why NavLink is useful for navigation menus and how active links can be styled differently.

### 4. How do Layout and Outlet work?

- **Asked:** How does the Outlet component work, and why is it useful when multiple pages share the same header and footer?
- **Got:** Outlet renders the component corresponding to a nested route. A shared Layout component can contain common elements such as the header, navigation and footer, while Outlet displays the selected page.
- **What I learned:** I understood how nested routes reduce duplicated code and allow multiple pages to share the same structure.

### 5. How do dynamic routes and useParams work?

- **Asked:** How does React Router recognize a dynamic route such as `/artworks/:id`, and how does useParams obtain the artwork ID?
- **Got:** The `:id` part of a route represents a dynamic parameter. The useParams hook reads the parameter value from the current URL.
- **What I learned:** I understood how one React component can display different artworks depending on the ID in the URL.

### 6. How does fetching a single artwork work?

- **Asked:** How can a React application retrieve only one artwork from a REST API instead of loading the entire artwork collection?
- **Got:** The application can send a GET request to an endpoint such as `/artworks/1`. The server returns the artwork corresponding to that ID. React can then display the returned information.
- **What I learned:** I understood how dynamic routes and API requests work together to display individual artwork detail pages.

### 7. How are loading and error states handled?

- **Asked:** How does React know when an API request is loading, successful or unsuccessful, and what happens if the requested artwork does not exist?
- **Got:** React can use state variables to track loading, data and errors. A missing resource typically produces an HTTP 404 response, which can be handled by displaying an appropriate message.
- **What I learned:** I understood why loading and error states are important for pages that retrieve information from an API.

### 8. How do CSS Modules work?

- **Asked:** What are CSS Modules, and how do they prevent CSS classes from interfering with styles used by other React components?
- **Got:** CSS Modules generate locally scoped class names. Styles are imported into React components and referenced through a JavaScript object, reducing naming conflicts between components.
- **What I learned:** I understood the difference between global CSS and locally scoped component styles.

### 9. What should remain in global CSS?

- **Asked:** What is the difference between global styles and component-specific styles, and when should each be used?
- **Got:** Global CSS is suitable for general page settings, shared CSS variables, fonts and reusable styles. CSS Modules are suitable for styles belonging to individual components or pages.
- **What I learned:** I understood how separating global CSS from component styles improves project organization and maintainability.

### 10. How does React Router handle unknown URLs?

- **Asked:** How does React Router handle a URL that does not match any defined route?
- **Got:** A route with the path `*` can match URLs that are not handled by other routes and display a Not Found page.
- **What I learned:** I understood how to provide feedback when users navigate to an invalid route.

## Conclusion

ChatGPT was used to understand the theoretical concepts behind React Router, dynamic routes, nested layouts, REST API requests and CSS Modules.

The explanations helped me understand how the different parts of the application work together and how client-side navigation and component-specific styling improve the structure of a React project.
