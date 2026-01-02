# Assignment 6 - Post Dashboard

**Student Name:** Burak Bakar
**Student Number:** 210408043
**Deadline:** 06.01.2026

## About the Project
This project is a Post Dashboard application developed to reinforce React fundamentals, specifically `useEffect` and `useReducer`. The application fetches data asynchronously from an external API (JSONPlaceholder), manages loading and error states, and allows users to filter posts.

## File Organization
The project is structured according to the Separation of Concerns principle:

- `/src/api/postsApi.js`: Handles data fetching logic only; contains no UI.
- `/src/reducer/postsReducer.js`: Manages the application state (Loading, Error, Data) using `useReducer`.
- `/src/components/`: Contains "dumb" components (presentational only).
  - `Post.jsx`: Design for a single post card.
  - `PostList.jsx`: Renders the list of posts.
  - `FilterForm.jsx`: Input field for search/filtering.
- `/src/App.jsx`: The main orchestrator component where logic and UI come together.

## Challenges Faced
During the development of this project, I gained experience in the following areas:
1. **State Management:** While replacing `useState` with `useReducer` seemed complex at first, it made managing loading, error, and success states much cleaner and easier.
2. **Derived State:** I learned that instead of storing filtered results in a separate state, calculating them during render (Derived State) is the correct approach for React performance and data consistency.
3. **Cleanup:** I implemented a cleanup function within `useEffect` to prevent memory leaks if the component unmounts during an asynchronous operation.

## Setup and Execution
To run this project locally:

1. Install dependencies:
   ```bash
   npm install
