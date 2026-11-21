# Stage 7: AI Log

## Tool
ChatGPT

## Purpose
Understanding how to create a controlled React form, validate user input, and save artwork changes through a REST API.

## Key Requests

### 1. Controlled Form and Validation

**Asked:** Explain how to build a controlled form using `useState`, `value`, and `onChange`, and how to prevent submitting an empty artwork title.

**Got:** Explanations of controlled inputs, form validation, and preventing the default form submission.

**Applied:** Used a controlled form with fields for artwork title, artwork type, and image path. An empty title displays an error message without sending a request.

### 2. Saving Artwork Data

**Asked:** Explain how to add, update, and delete artworks through the API and keep changes after refreshing the page.

**Got:** Explanations of POST, PATCH, and DELETE requests and how React state should be updated after a successful server response.

**Applied:** Connected artwork creation, Sold/Available updates, and deletion to the API.

### 3. Handling Errors and Saving State

**Asked:** Explain how the form should behave when the API is unavailable and how to prevent multiple submissions.

**Got:** Guidance on displaying errors, preserving form values after failed requests, and disabling the submit button during saving.

**Applied:** The form displays `Failed to fetch` when the API is stopped, keeps the entered title, and shows `Saving...` while waiting for the server.

## Testing

The following behaviors were tested manually:

- Empty title displays a validation error.
- Added artworks remain after page refresh.
- Sold/Available changes remain after refresh.
- Deleted artworks do not reappear after refresh.
- API errors are displayed without clearing the form.
- The submit button shows `Saving...` and is disabled while the request is pending.

## What I Learned

I learned how controlled forms work in React and why validation should happen before sending data to the server.

I also understood how asynchronous API requests affect the interface and why the form should reset only after a successful response.

Testing with the API stopped and with an artificial delay helped me understand error handling and loading states.