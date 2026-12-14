
# Art Gallery

Art Gallery is a web application dedicated to discovering, showcasing, buying and selling artworks. It allows artists to present their creations and visitors to explore different types of art. 

## Data model

| Field | Type | Notes |
|---|---|---|
| id | integer | Unique identifier for each artwork |
| title | text | Artwork title; maximum length: 100 characters |
| sold | boolean | true for sold and false for available |
| artwork_type | fixed values | Painting, Illustration, Digital Art |
| image | text | Path or URL of the artwork image |
| categorie_id | foreign key | References the artwork category |
| user_id | foreign key | References the artist who owns the artwork |

### User data model

| Field | Type | Notes |
|---|---|---|
| id | integer | Unique identifier for each user |
| nume | text | User's name |
| email | text | Unique email address |
| parola_hash | text | Password stored as a bcrypt hash |
| account_role | fixed values | Reserved for future role-based access |
| created_at | timestamp | Account creation date |

### Sample data

1. Sunset Landscape — available — Painting
2. Silent Forest — sold — Painting
3. Abstract Flowers — available — Painting

These are the intended sample records for the gallery. Stage 2 represents artwork availability with `available` and artwork type with `type`; React uses `sold` and `artwork_type`.

### React gallery

The React application displays artworks loaded from a custom REST API built with Node.js and Express.

Artwork data is stored in MariaDB, with persistence provided by Docker volumes.

Authenticated users can add, view, edit and delete their own artworks. All visitors can explore the public gallery and view individual artwork details.

Authentication is implemented using JWT, and passwords are securely stored as bcrypt hashes.

## Stage 1: static mockup

The HTML/CSS mockup includes a header, a visual Add artwork form with a title field and artwork type selection, and three artwork cards. A sold artwork is displayed differently from available artworks. The main layout has two columns on desktop and one column below 700 px. The design uses CSS variables, hover effects, visible keyboard focus and a dark theme.

## Stage 2: JavaScript data logic

`mockup/artworks.js` contains the initial data and functions for listing titles, counting available artworks, searching by title, adding artworks, changing availability and deleting artworks. Input validation rejects empty titles and invalid artwork types. The operations return new arrays without modifying the original data. Tests print their results in the browser console, without DOM manipulation.

## Stage 3: Vite and React

The application was migrated to Vite and React in the `frontend/` folder. The initial artwork data was placed in `App.jsx`, and the header displayed the application name and a counter calculated from the array. The data was initially rendered as formatted JSON. The mockup's CSS was reused and adapted to a single main column.

## Stage 4: components

The gallery uses `ArtworkList` and `ArtworkCard` as separate React components. `ArtworkList` receives the artworks through props and renders the cards with `map()` and unique keys. `ArtworkCard` receives the data of an individual artwork and displays its title, type and availability status. An empty list displays a message, and sold artworks have a different appearance.

## Stage 5: local state and events

The artwork list is managed with `useState` in `App.jsx`. Checkboxes change the Sold/Available status, and Delete buttons remove artworks. Updates use immutable operations such as `map()` and `filter()`, while the header counter is recalculated from the current list. A theme button switches between light and dark mode using React state and the `data-theme` attribute.

Additional interface features include filters for Painting, Illustration and Digital Art, search by artwork title with suggestions, enlarged artwork previews that preserve image proportions, and a Painting on Clothes section with videos of hand-painted clothing. Artwork images are presented with transparent backgrounds where applicable.

Artwork state and theme selection are not saved permanently and return to their initial values after a page refresh. The React gallery does not yet include the Add artwork form.

## Stage 6: data from a mock API

In Stage 6, artwork data was moved from the React application to `frontend/db.json`.

A mock REST API was created using `json-server`, running on port 3001. The React application retrieves artwork data using `fetch` and `useEffect`.

API requests are managed in `frontend/src/api.js`, while the API address is configured through the `VITE_API_URL` environment variable.

The application handles three states:

- **Loading:** A message is displayed while waiting for the API response.
- **Success:** The artworks retrieved from the server are displayed in the gallery.
- **Error:** An error message is displayed if the API is unavailable.

The initial artworks were transferred to `db.json`, together with additional records for testing the API.

The API can be started using `npm run api`, while the React application runs separately using `npm run dev`.

## Stage 7: form and validation

In Stage 7, the Art Gallery application was extended with a functional Add artwork form.

The form is implemented as a controlled React component using `useState`, `value` and `onChange`. Users can enter an artwork title, select its type and optionally provide an image path.

Form validation prevents submitting an empty title and displays an error message without sending an API request.

The application uses the REST API for all artwork operations:

- **POST:** Add a new artwork.
- **PATCH:** Update the Sold/Available status.
- **DELETE:** Remove an artwork.

Changes are saved in `db.json` and remain after refreshing the page.

During submission, the button displays `Saving...` and is disabled to prevent duplicate requests. The form is cleared only after a successful save.

If the API is unavailable, an error message is displayed and the entered form values are preserved.

The project includes a `tw.json` configuration file in the repository root and the required `data-testid` attributes for automated testing.

### Stage 7 testing

The following tests were performed successfully:

- Empty title validation displays an error.
- Adding an artwork persists after refreshing the page.
- Changing Sold/Available persists after refreshing.
- Deleting an artwork persists after refreshing.
- Stopping the API displays `Failed to fetch` without clearing the form.
- Adding an artificial API delay displays `Saving...` and disables the submit button.

## Stage 8: routing and CSS Modules

In Stage 8, Art Gallery was extended with client-side navigation using React Router. `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink` and `Outlet` allow navigating without a full page reload.

### Application routes

- `/home` - Home page with featured artworks and Explore More button.
- `/` - Complete artwork gallery and Add artwork form.
- `/gallery` - Redirects to the main gallery.
- `/clothes` - Wearable Art and hand-painted clothing.
- `/artworks/:id` - Detail page for a selected artwork.
- `/about` - About page describing the project.
- `*` - Not Found page for unknown routes.

### Shared layout and artwork details

`Layout.jsx` contains the common header, navigation, theme toggle and footer. The active page is displayed through `Outlet`.

Artwork images and titles link to the corresponding detail page. `ArtworkDetailPage.jsx` reads the artwork ID using `useParams` and requests that artwork from the REST API using `fetchArtwork(id)` in `frontend/src/api.js`.

The detail page displays the artwork title, image, type and Sold/Available status.

Loading and error states are handled, including requests for artworks that do not exist.

The Back to Gallery link returns to the main gallery.

### Styling and functionality

Component and page styles were organized into CSS Modules, including:

- `Layout.module.css`
- `ArtworkCard.module.css`
- `ArtworkList.module.css`
- `ArtworkForm.module.css`
- `GalleryPage.module.css`
- `ArtworkDetailPage.module.css`
- `AboutPage.module.css`
- `NotFoundPage.module.css`
- `ClothesGallery.module.css`

The global `frontend/src/index.css` keeps CSS variables and shared styles.

The design retains:

- Dark green, brown, beige and gold color palette.
- Light and dark themes.
- Responsive artwork gallery with two columns on desktop.
- Artwork images displayed without cropping.
- Artwork type filters and title search.
- Painting on Clothes video section.
- Hover effects and keyboard focus styles.

The gallery continues to support API-based operations introduced in Stage 7:

- Adding new artworks.
- Changing Sold/Available status.
- Deleting artworks.
- Saving changes through the REST API.
- Preserving changes after refreshing the page.

### Stage 8 verification

The production build was verified successfully using:

```bash
npm run build
```

The application includes the required `data-testid` attributes for navigation, artwork links, detail pages and the Not Found page.

The final manual verification includes:

- Navigating between Home, Gallery, Clothes and About.
- Opening an artwork detail page.
- Refreshing an artwork detail page.
- Displaying an error for a missing artwork.
- Displaying the Not Found page for an unknown route.
- Returning to the gallery using Back to Gallery.
- Checking the existing artwork CRUD functionality.
- Checking the responsive layout and both themes.

## Stage 9: own backend with Express

The json-server mock API was replaced with a custom REST API
built using Node.js and Express.

Implemented features:
- REST endpoints for listing, retrieving, adding, updating
  and deleting artworks.
- Server-side validation of artwork data.
- Appropriate HTTP status codes and error messages.
- Centralized error handling.
- CORS configuration for frontend-backend communication.
- Health check endpoint at `/health`.
- Removal of json-server and db.json.
- Improved navigation between Home, Gallery, Clothes and About.

Artwork data is stored in memory and resets when the backend
server is restarted. Database persistence will be implemented
in Stage 10.

## Stage 10: MariaDB and full CRUD

The Art Gallery application now uses a MariaDB database running in Docker. Artwork data is stored permanently in a relational database instead of the server's memory.

- Three database tables with primary and foreign keys.
- Persistent data using Docker volumes.
- Database connection using a connection pool.
- Parameterized SQL queries to prevent SQL injection.
- Artwork categories retrieved using LEFT JOIN.
- Full CRUD operations: create, read, update and delete artworks.
- Artwork editing directly from the detail page.
- Reusable form for adding and editing artworks.
- Server-side validation and database error handling.
- Database configuration using environment variables.

## Stage 11: Authentication with JWT

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- Artwork ownership based on the authenticated user ID.
- Users can manage only their own artworks.
- Session persistence after page refresh.
- Logout functionality.
- Public gallery accessible without authentication.
- Public artwork detail pages.
- Search autocomplete and artwork filtering.
- Continue as guest functionality.

## Stage 12: Docker Compose

The entire Art Gallery application runs using Docker Compose.

- MariaDB stores artwork and user data.
- The backend runs in a Node.js container.
- The React frontend is built using a multi-stage Dockerfile and served by nginx.
- Docker Compose manages all three services.
- The backend waits for the database to become available.
- Environment variables are used for application configuration.
- Docker volumes preserve database records and uploaded artwork images.
- nginx supports React Router navigation and detail page refreshes.
- The backend container runs as a non-root user.

The application can be started with a single command without installing Node.js locally.

### Account types

- **Authenticated user:** Can manage their own artwork collection and explore the public gallery.
- **Guest:** Can explore the public gallery without creating an account.

### Authentication and security

Passwords are stored as bcrypt hashes. Protected API requests require a valid JWT. Artwork ownership is determined by the authenticated user ID, not by values submitted by the client.

The JWT secret is configured through environment variables and is not published on GitHub.

## How to run
### Docker Compose (recommended)

Make sure Docker Desktop is installed and running.

From the project root, copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Configure the database credentials and generate a secure JWT secret for personal use.

Start the entire application:

```bash
docker compose up --build -d
```

- Application: http://localhost:8080
- Backend API: http://localhost:3001
- Health check: http://localhost:3001/health

Check the running services:

```bash
docker compose ps
```

Stop the application without deleting stored data:

```bash
docker compose down
```
### HTML/CSS and JavaScript mockup (Stages 1–2)

Open `mockup/index.html` in a browser. JavaScript results and validation messages can be viewed in the browser developer console (F12).
## Local development

The following instructions are intended for local development without running the complete Docker Compose stack.

To run the backend separately, MariaDB must publish port 3306 to the host machine. The default Stage 12 configuration keeps the database accessible only within the Docker network.

### Database (MariaDB)

Make sure Docker Desktop is installed and running.

Open a terminal from the project root:

```bash
cp .env.example .env
docker compose up -d
```

Check the database container status:

```bash
docker compose ps
```

The database schema and initial data are defined in `database/schema.sql`.

### Backend

Open a terminal from the project root:

```bash
cd backend
npm install
cp .env.example .env
```

The database credentials in `backend/.env` must match the corresponding values in the root `.env` file.

The backend requires a `JWT_SECRET` configured in `backend/.env`.

A secure secret can be generated using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated secret into the `JWT_SECRET` variable in `backend/.env`.

`JWT_EXPIRES_IN` defines the authentication token expiration time.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:3001`.

### Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

The API address is configured using `VITE_API_URL`, as documented in `frontend/.env.example`.

### Production build

From the frontend directory:

```bash
npm run build
```

### Database management

Stop the database without deleting stored data:

```bash
docker compose down
```

Reset the database to its initial data:

```bash
docker compose down -v
docker compose up -d
```

Warning: running `docker compose down -v` deletes database records and uploaded artwork images stored in Docker volumes. The database is initialized again from `database/schema.sql`.

### API endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/health` | Check API status | Public |
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Authenticate a user | Public |
| GET | `/auth/me` | Get the authenticated user | Authenticated |
| GET | `/gallery` | Get all public artworks | Public |
| GET | `/gallery/:id` | Get public artwork details | Public |
| GET | `/artworks` | Get the artist's own artworks | Artist |
| GET | `/artworks/:id` | Get details of an owned artwork | Artist |
| POST | `/artworks` | Create an artwork | Artist |
| PATCH | `/artworks/:id` | Update an owned artwork | Artist |
| DELETE | `/artworks/:id` | Delete an owned artwork | Artist |
| GET | `/categories` | Get all artwork categories | Public |
| POST | `/uploads` | Upload an artwork image | Artist |

## AI usage

| Tool | Used for |
|---|---|
| ChatGPT | Understanding HTML and CSS structure, Grid, Flexbox, responsive layouts, focus styles and dark mode in Stage 1 |
| ChatGPT | Understanding JavaScript array methods, validation, immutable updates and console testing in Stage 2 |
| ChatGPT | Understanding Vite and React, project organization and rendering formatted JSON in Stage 3 |
| ChatGPT | Understanding components, props, `map()`, unique keys and conditional rendering in Stage 4 |
| ChatGPT | Understanding `useState`, event handlers, theme switching, artwork search, image presentation and transparent backgrounds in Stage 5 |
| ChatGPT | Understanding REST APIs, json-server, fetch, useEffect, loading states, error handling and environment variables in Stage 6 |
| ChatGPT | Understanding controlled forms, input validation, POST/PATCH/DELETE requests, asynchronous saving and error in Stage 7 |
| ChatGPT | Understanding React Router, dynamic detail pages, `useParams`, navigation, shared layout and CSS Modules in Stage 8 |
| ChatGPT | Understanding Node.js, Express, REST routes, server-side validation, HTTP status codes, CORS and API testing with curl in Stage 9 |
| ChatGPT | Understanding MariaDB, Docker Compose, relational databases, primary and foreign keys, parameterized SQL queries, LEFT JOIN, data persistence and full CRUD operations in Stage 10 |
| ChatGPT | Understanding JWT authentication, bcrypt password hashing, protected routes, user ownership, session management and React state management in Stage 11 |
| ChatGPT | Understanding Dockerfiles, multi-stage builds, Docker Compose, nginx, container networking, environment variables, persistent volumes and application testing in Stage 12 |

Detailed AI logs for Stages 1–12 are available in the [ai-log](ai-log/) directory.

## Verification checklists

The tables document the requirements for each completed stage. Each row identifies the corresponding implementation or documentation and a method for verifying it.


### Stage 1 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | Project description, data model, sample data and run instructions | [Data model](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#data-model), [How to run](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#how-to-run) | Read README |
| S1-R2 | AI usage documented in README | [AI usage](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#ai-usage) | Read AI usage section |
| S1-R3 | AI log for Stage 1 | [etapa-01.md](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/ai-log/etapa-01.md) | Read AI log |
| S1-R4 | Header, Add artwork form and three distinct cards | [index.html](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/index.html#L13-L179) | Open mockup |
| S1-R5 | Sold artwork has distinct visual styling | [Sold card CSS](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/mockup/style.css#L380-L386) | Inspect sold card |
| S1-R6 | Two columns on desktop; one below 700 px | [Desktop layout](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/mockup/style.css#L187-L197), [Mobile layout](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/mockup/style.css#L544-L550) | Resize browser above and below 700 px |
| S1-R7 | Visible focus and readable dark mode | [Focus](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/mockup/style.css#L531-L535), [Dark mode](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/mockup/style.css#L592-L633) | Use Tab and test dark system theme |
| S1-R8 | Mockup published in Git history | [Mockup commit](https://github.com/dary133/Galerie-de-arta/commit/957e576cd2bc6536deb1a7dc48aa3ec34c6aa2eb) | Inspect commit history |

### Stage 2 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JavaScript linked to HTML and console output on page load | [index.html](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/index.html#L7-L12) | Open page and inspect Console (F12) |
| S2-R2 | At least three artworks with ID, title, status and fixed type | [Artwork data](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/artworks.js#L1-L27) | Read initial array |
| S2-R3 | List, count, search, add, toggle and delete functions | [Functions](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/artworks.js#L30-L111), [Tests](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/artworks.js#L114-L171) | Check console results |
| S2-R4 | Reject empty title and invalid artwork type | [Validation](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/artworks.js#L65-L88), [Tests](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/artworks.js#L174-L182) | Inspect validation messages in Console |
| S2-R5 | Original array remains unchanged after adding | [Immutability test](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/mockup/artworks.js#L136-L154) | Compare initial and new array lengths |
| S2-R6 | Stage 2 README section and AI log | [README Stage 2](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#stage-2-javascript-data-logic), [etapa-02.md](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/ai-log/etapa-02.md) | Read both documents |
| S2-R7 | JavaScript logic published in Git history | [Stage 2 commit](https://github.com/dary133/Galerie-de-arta/commit/957e576cd2bc6536deb1a7dc48aa3ec34c6aa2eb) | Inspect commit history |

### Stage 3 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | Vite development server starts | [package.json](https://github.com/dary133/Galerie-de-arta/blob/7b005317d987d36899a9962a8bdbc83326867998/frontend/package.json) | Run `npm install` and `npm run dev` |
| S3-R2 | Application name and data-derived counter | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/7b005317d987d36899a9962a8bdbc83326867998/frontend/src/App.jsx#L23-L42) | Run Stage 3 version and inspect header |
| S3-R3 | Project-specific sample data | [Initial array](https://github.com/dary133/Galerie-de-arta/blob/7b005317d987d36899a9962a8bdbc83326867998/frontend/src/App.jsx#L2-L21) | Compare with sample data |
| S3-R4 | Stage 1 CSS styles reused in React | [App.css](https://github.com/dary133/Galerie-de-arta/blob/7b005317d987d36899a9962a8bdbc83326867998/frontend/src/App.css) | Compare mockup and React appearance |
| S3-R5 | Dependencies ignored and production build available | [.gitignore](https://github.com/dary133/Galerie-de-arta/blob/7b005317d987d36899a9962a8bdbc83326867998/frontend/.gitignore#L10-L12), [package.json](https://github.com/dary133/Galerie-de-arta/blob/7b005317d987d36899a9962a8bdbc83326867998/frontend/package.json) | Check repository and run `npm run build` |
| S3-R6 | Stage 3 README section and AI log | [README Stage 3](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#stage-3-vite-and-react), [etapa-03.md](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/ai-log/etapa-03.md) | Read both documents |
| S3-R7 | Vite/React project published in Git history | [React commit](https://github.com/dary133/Galerie-de-arta/commit/7b005317d987d36899a9962a8bdbc83326867998) | Inspect commit history |

### Stage 4 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | Separate reusable React components | [Components folder](https://github.com/dary133/Galerie-de-arta/tree/5626f1e9757bf5f98d25650e15743cfd128ee216/frontend/src/components) | Open components folder |
| S4-R2 | ArtworkCard receives artwork through props | [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/5626f1e9757bf5f98d25650e15743cfd128ee216/frontend/src/components/ArtworkCard.jsx#L1-L21) | Read code |
| S4-R3 | List rendered using `map()` and stable `key` | [ArtworkList.jsx](https://github.com/dary133/Galerie-de-arta/blob/5626f1e9757bf5f98d25650e15743cfd128ee216/frontend/src/components/ArtworkList.jsx#L1-L16) | Read code and inspect Console |
| S4-R4 | Message shown for an empty artwork list | [ArtworkList.jsx](https://github.com/dary133/Galerie-de-arta/blob/5626f1e9757bf5f98d25650e15743cfd128ee216/frontend/src/components/ArtworkList.jsx#L4-L9) | Test with an empty array |
| S4-R5 | Sold status changes artwork card appearance | [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/5626f1e9757bf5f98d25650e15743cfd128ee216/frontend/src/components/ArtworkCard.jsx#L4-L14), [App.css](https://github.com/dary133/Galerie-de-arta/blob/5626f1e9757bf5f98d25650e15743cfd128ee216/frontend/src/App.css#L425-L435) | Inspect sold card styling |
| S4-R6 | Stage 4 README section and AI log | [README Stage 4](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#stage-4-components), [etapa-04.md](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/ai-log/etapa-04.md) | Read both documents |
| S4-R7 | Stage 4 published in Git history | [Stage 4 commit](https://github.com/dary133/Galerie-de-arta/commit/5626f1e9757bf5f98d25650e15743cfd128ee216) | Inspect commit history |

### Stage 5 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | Artwork list managed in parent `useState` | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L37-L42) | Read state declaration |
| S5-R2 | Checkbox toggles status and card styling | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L44-L53), [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/components/ArtworkCard.jsx#L1-L35) | Click artwork checkbox |
| S5-R3 | Delete removes the selected artwork | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L55-L60), [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/components/ArtworkCard.jsx#L39-L47) | Click Delete |
| S5-R4 | Header counter derived from the artwork list | [Counter](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L69-L72), [Header](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L103-L108) | Toggle or delete and inspect header count |
| S5-R5 | Immutable state updates using `map()` and `filter()` | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L44-L60) | Read state update handlers |
| S5-R6 | Light/dark toggle with React state and `data-theme` | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.jsx#L30-L67), [App.css](https://github.com/dary133/Galerie-de-arta/blob/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd/frontend/src/App.css#L870-L888) | Toggle light/dark mode |
| S5-R7 | React Console, README and Stage 5 AI log | [README Stage 5](https://github.com/dary133/Galerie-de-arta/blob/f7ccfb2fb86e1f97d34595d836952902e02ffc34/README.md#stage-5-local-state-and-events), [etapa-05.md](https://github.com/dary133/Galerie-de-arta/blob/5a680d93f8d06ff63f3ccc3113cdbae388384fb0/ai-log/etapa-05.md) | Inspect Console and read documentation |
| S5-R8 | Stage 5 published in Git history | [Stage 5 commit](https://github.com/dary133/Galerie-de-arta/commit/ef93cb37bbeb7d91584ff49e7c2a45865a84c8dd) | Inspect commit history |


### Stage 6 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts the REST API and the artworks endpoint returns JSON | [package.json](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/package.json), [db.json](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/db.json) | Run `npm run api` and open `http://localhost:3001/artworks` |
| S6-R2 | Artwork data is loaded from the API instead of a hardcoded React array | [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/GalleryPage.jsx), [db.json](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/db.json) | Inspect the data loading logic and artwork records |
| S6-R3 | A loading message is displayed while waiting for the API response | [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/GalleryPage.jsx) | Add an artificial API delay and refresh the application |
| S6-R4 | An error message is displayed when the API is unavailable | [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/GalleryPage.jsx) | Stop the API and refresh the application |
| S6-R5 | API requests are centralized in api.js and the API URL is configurable | [api.js](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/api.js), [.env.example](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/.env.example) | Inspect fetch requests and the `VITE_API_URL` configuration |
| S6-R6 | README contains Stage 6 documentation and the corresponding AI log | [README.md](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/README.md), [etapa-06.md](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/ai-log/etapa-06.md) | Read Stage 6 documentation and AI log |
| S6-R7 | Stage 6 implementation is published in Git history | [Stage 6 commit](https://github.com/dary133/Galerie-de-arta/commit/8b3a2d4d6b0b7688965ede87df4d28455bedfcca) | Inspect the Stage 6 commit and changed files |

### Stage 7 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | The Add artwork form is controlled using value and onChange | [ArtworkForm.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkForm.jsx) | Inspect the form fields and React state handlers |
| S7-R2 | Empty title validation displays an error without sending an API request | [ArtworkForm.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkForm.jsx) | Submit an empty title and inspect the browser Network tab |
| S7-R3 | Adding an artwork sends a POST request and persists after refresh | [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/GalleryPage.jsx), [api.js](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/api.js) | Add an artwork and refresh the page |
| S7-R4 | Sold/Available updates and artwork deletion persist after refresh | [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/GalleryPage.jsx), [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkCard.jsx) | Change an artwork status, delete another artwork and refresh |
| S7-R5 | The submit button is disabled while saving and form values are preserved on error | [ArtworkForm.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkForm.jsx), [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/GalleryPage.jsx) | Add an artificial API delay, then test submission with the API stopped |
| S7-R6 | tw.json and the required data-testid attributes are present | [tw.json](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/tw.json), [ArtworkForm.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkForm.jsx), [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkCard.jsx) | Inspect the resource configuration and data-testid attributes |
| S7-R7 | Stage 7 is documented in README and the AI log was added in a later commit | [README.md](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/README.md), [etapa-07.md](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/ai-log/etapa-07.md) | Read the Stage 7 documentation and AI log |
| S7-R8 | Stage 7 implementation and later updates are published in Git history | [Stage 7 commit](https://github.com/dary133/Galerie-de-arta/commit/84de18bf478f8871ad31ffec913383bf628c102f), [Stage 7 updates](https://github.com/dary133/Galerie-de-arta/commit/f05ca0ffc9b21db702e385117132b7175ab46060) | Inspect the initial Stage 7 commit and later updates |

### Stage 8 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | Header navigation works without reloading the entire page | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/App.jsx), [Layout.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/Layout.jsx) | Click Home, Gallery, Clothes and About and verify client-side navigation |
| S8-R2 | Clicking an artwork title or image opens the corresponding detail page | [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkCard.jsx), [ArtworkDetailPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/ArtworkDetailPage.jsx) | Click an artwork title or image and verify its details |
| S8-R3 | Refreshing the detail page works and missing artwork IDs display an error | [ArtworkDetailPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/ArtworkDetailPage.jsx), [api.js](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/api.js) | Refresh `/artworks/1` and open a nonexistent artwork ID |
| S8-R4 | Unknown routes display a Not Found page | [App.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/App.jsx), [NotFoundPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/NotFoundPage.jsx) | Open `/test` and verify the Not Found page |
| S8-R5 | Component styles are organized using CSS Modules and global styles are kept in index.css | [Components folder](https://github.com/dary133/Galerie-de-arta/tree/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components), [Pages folder](https://github.com/dary133/Galerie-de-arta/tree/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages), [index.css](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/index.css) | Inspect CSS Modules, global variables and shared styles |
| S8-R6 | Required data-testid attributes and the configured artwork resource are present | [tw.json](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/tw.json), [Layout.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/Layout.jsx), [ArtworkCard.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/components/ArtworkCard.jsx), [ArtworkDetailPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/ArtworkDetailPage.jsx), [NotFoundPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/frontend/src/pages/NotFoundPage.jsx) | Check data-testid attributes and the `/artworks/:id` route |
| S8-R7 | README documents Stage 8 and the corresponding AI log is included | [README.md](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/README.md), [etapa-08.md](https://github.com/dary133/Galerie-de-arta/blob/f05ca0ffc9b21db702e385117132b7175ab46060/ai-log/etapa-08.md) | Read the Stage 8 documentation and AI log |
| S8-R8 | Stage 8 implementation is published in Git history | [Stage 8 commit](https://github.com/dary133/Galerie-de-arta/commit/f05ca0ffc9b21db702e385117132b7175ab46060) | Inspect the commit and changed files |

### Stage 9 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | Express backend starts on port 3001 | [package.json](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/backend/package.json), [server.js](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/backend/src/server.js) | Run `npm run dev` in backend and open `/health` |
| S9-R2 | All five REST routes return correct HTTP status codes | [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/backend/src/routes/artworks.js#L137-L205) | Test GET, POST, PATCH and DELETE requests using curl |
| S9-R3 | Invalid data returns HTTP 400 with a clear error message | [validation.js](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/backend/src/validation.js#L9-L71), [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/backend/src/routes/artworks.js#L151-L169) | Send a POST request with an empty title |
| S9-R4 | React application works with the Express backend and json-server is removed | [package.json](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/frontend/package.json), [api.js](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/frontend/src/api.js) | Start backend and frontend, then test adding, toggling and deleting artworks |
| S9-R5 | CORS is configured and the browser console has no CORS errors | [app.js](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/backend/src/app.js) | Open the application and inspect the browser console |
| S9-R6 | README contains Stage 9 documentation and the corresponding AI log | [README.md](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/README.md), [etapa-09.md](https://github.com/dary133/Galerie-de-arta/blob/c741513c20fd227ea33482436ddd8786dc65f4b9/ai-log/etapa-09.md) | Read Stage 9 documentation and AI log |
| S9-R7 | Stage 9 implementation is published in Git history | [Stage 9 commit](https://github.com/dary133/Galerie-de-arta/commit/c741513c20fd227ea33482436ddd8786dc65f4b9) | Inspect the commit history |

### Stage 10 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | Three tables with primary and foreign keys | [schema.sql](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/database/schema.sql) | Check the users, categories and artworks tables |
| S10-R2 | Data survives server and container restart | [docker-compose.yml](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/docker-compose.yml) | Add an artwork, restart the server and container, then refresh |
| S10-R3 | Artwork list shows the category name via JOIN | [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/backend/src/routes/artworks.js) | Open the gallery and check category names |
| S10-R4 | Add, edit, toggle sold status and delete artworks from the UI | [GalleryPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/frontend/src/pages/GalleryPage.jsx), [ArtworkDetailPage.jsx](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/frontend/src/pages/ArtworkDetailPage.jsx) | Test each CRUD operation in the interface |
| S10-R5 | SQL queries use parameterized values | [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/backend/src/routes/artworks.js) | Check that SQL queries use parameter placeholders |
| S10-R6 | .env is not on GitHub and the application uses a dedicated database user | [.gitignore](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/.gitignore), [backend/.gitignore](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/backend/.gitignore), [.env.example](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/backend/.env.example) | Check repository files and database configuration |
| S10-R7 | Docker Compose starts the database and supports resetting the initial data | [docker-compose.yml](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/docker-compose.yml), [schema.sql](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/database/schema.sql) | Run docker compose up -d and test docker compose down -v in a separate test environment |
| S10-R8 | README Stage 10 section and AI log | [README.md](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/README.md), [AI log](https://github.com/dary133/Galerie-de-arta/blob/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce/ai-log/etapa-10.md) | Read the documentation |
| S10-R9 | Stage 10 commit pushed to GitHub | [Stage 10 commit](https://github.com/dary133/Galerie-de-arta/commit/1b4a9aaa6b69b139b9ec50c64e6f6b02778ba6ce) | Check the GitHub commit history |

### Stage 11 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | Registration creates a user account and stores the password only as a bcrypt hash | [auth.js](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/routes/auth.js) | Register a new user and check parola_hash in the users table |
| S11-R2 | Invalid login returns HTTP 401 with the same generic error message | [auth.js](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/routes/auth.js) | Test login with an incorrect password and an unknown email |
| S11-R3 | Protected routes return HTTP 401 without a valid JWT | [app.js](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/app.js), [auth middleware](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/middleware/auth.js) | Send a GET request to /artworks without a token and with an invalid token |
| S11-R4 | Two artists see different lists containing only their own artworks | [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/routes/artworks.js) | Log in with two different artist accounts and compare their personal artwork lists |
| S11-R5 | Accessing another user's artwork through protected routes returns HTTP 404 on read, update and delete | [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/routes/artworks.js) | Send GET, PATCH and DELETE requests using another artist's token and artwork ID |
| S11-R6 | Artwork ownership is determined exclusively by req.user.id | [artworks.js](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/backend/src/routes/artworks.js) | Check req.user.id usage and verify that DEMO_USER_ID and req.body.user_id are not used |
| S11-R7 | Refresh preserves the authenticated session and logout closes it | [AuthContext.jsx](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/frontend/src/auth/AuthContext.jsx), [ProtectedRoute.jsx](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/frontend/src/auth/ProtectedRoute.jsx), [Layout.jsx](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/frontend/src/components/Layout.jsx) | Log in, refresh the page, log out and try accessing a protected page |
| S11-R8 | README contains Stage 11 documentation and the corresponding AI log | [README.md](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/README.md), [etapa-11.md](https://github.com/dary133/Galerie-de-arta/blob/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac/ai-log/etapa-11.md) | Read the documentation and AI log |
| S11-R9 | Stage 11 implementation is published in Git history | [Stage 11 commit](https://github.com/dary133/Galerie-de-arta/commit/c3d71b7c8f405e01e83d519e4174e10c7fd3ebac) | Inspect the GitHub commit history |

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
