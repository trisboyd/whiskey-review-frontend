Development Plan: Whiskey Review App (Plan B: Vertical-Slice Approach)
This plan prioritizes getting a minimal, end-to-end user flow working quickly (read and write one review) before building out the full feature set. Technologies used are React + TypeScript (Frontend), Node.js + Apollo Server + GraphQL + TypeScript (Backend), and Google Firestore (Database).
Phase 1: UI/UX Blueprint and Mocking (Frontend Focus)
Goal: Create the complete, static user interface using hardcoded mock data. Validate the look and feel.


Task ID
Component
Description
Technology/Tool
1.1
Setup
Initialize the React/Vite project with a TypeScript template. Install and configure Tailwind CSS.
create-vite, Tailwind
1.2
Data Modeling
Define core TypeScript interfaces (IWhiskey, IReview, IUser) for all data objects in a shared file (e.g., src/types.ts).
TypeScript
1.3
Mock Data
Create a file (src/mockData.ts) containing several instances of IWhiskey and IReview to simulate data from the server.
TypeScript
1.4
Layout
Build the main App layout (header, footer, navigation). Ensure it is fully responsive using Tailwind breakpoints (sm:, md:, lg:).
React, Tailwind
1.5
Whiskey List View
Create the WhiskeyList component. Map over the mock data to display cards showing: Name, Distillery, and Average Rating (calculated from mock reviews).
React, TypeScript, Tailwind
1.6
Whiskey Detail View
Create the WhiskeyDetail component. Render a single mock whiskey, including its description, tasting notes, and a list of associated mock reviews.
React, Tailwind
1.7
Review Form
Create the static ReviewForm component with fields for rating (1-5 stars), text notes, and a submit button. The button should only log data to the console (no actual API call yet).
React, Tailwind

Phase 2: Core Backend Read Slice (API and DB Connection)
Goal: Connect the UI's Read functionality to the real database (Firestore) via a basic GraphQL API.
Task ID
Component
Description
Technology/Tool
2.1
Project Setup
Initialize the Node.js project. Set up TypeScript environment and install Apollo Server dependencies.
Node.js, npm, TypeScript, Apollo
2.2
DB Setup
Configure the Google Firestore connection logic. Create initial data entries for 5-10 whiskies and 10-15 reviews across those whiskies.
Firestore SDK
2.3
GraphQL Schema (Read)
Define the minimal GraphQL Schema (SDL) including the Whiskey type and the whiskies: [Whiskey!]! and whisky(id: ID!): Whiskey Query types.
GraphQL (SDL)
2.4
Resolvers (Read)
Implement the Node.js Resolvers for the read queries (whiskies and whisky). These resolvers must fetch data directly from Firestore.
Node.js, TypeScript, Apollo
2.5
Frontend Integration
In the React app, configure Apollo Client. Replace the mock data fetches in the WhiskeyList and WhiskeyDetail components with live GraphQL Queries.
React, Apollo Client
2.6
Read Verification
Verify that the application now displays real data pulled from the Firestore database and that the UI components render correctly.
Local testing (Browser, Apollo Sandbox)

Phase 3: Core Backend Write Slice (Mutation Connection)
Goal: Complete the MVP by enabling users to submit new reviews that persist in the database.
Task ID
Component
Description
Technology/Tool
3.1
GraphQL Schema (Write)
Update the GraphQL Schema to include the ReviewInput type and the addReview(input: ReviewInput!): Review Mutation.
GraphQL (SDL)
3.2
Resolvers (Write)
Implement the addReview Resolver. This logic must correctly calculate the new average rating for the target whiskey after the review is added and update the whiskey document in Firestore atomically.
Node.js, TypeScript, Firestore SDK
3.3
Frontend Mutation
Update the React ReviewForm component to handle submission. Implement the GraphQL Mutation call using Apollo Client.
React, Apollo Client
3.4
UI Feedback & Refetching
After a successful mutation, reset the form and ensure the WhiskeyDetail view automatically refetches the data (or updates the cache) to show the newly submitted review and the updated average rating.
React, Apollo Client Cache Management
3.5
MVP Complete
Verify that a new review submitted through the UI appears instantly on the Whiskey Detail page and is correctly stored in Firestore.
Local testing

Phase 4: Schema Expansion & Polish
Goal: Add core features and ensure type safety across the entire application.
Task ID
Component
Description
Technology/Tool
4.1
Filtering Logic
Add query arguments to the whiskies GraphQL Query (e.g., filterByDistillery: String, sortByRating: Boolean). Implement the corresponding filtering and sorting logic in the backend Firestore query.
GraphQL, Firestore Querying
4.2
Search Component
Create a responsive Search input component on the WhiskeyList view. Hook it up to the updated GraphQL whiskies query.
React, Apollo Client
4.3
Input Validation
Implement comprehensive server-side validation in the backend resolvers (e.g., ensuring ratings are between 1 and 5, and required fields are present).
TypeScript, Apollo Server
4.4
User Feedback
Enhance the UI with better loading states (<Spinner />), error boundaries, and informative toast notifications for successful mutations or failures.
React, Tailwind

Phase 5: Deployment (CI/CD Setup)
Goal: Publish the application to a public, free-tier hosting platform.
Task ID
Component
Description
Technology/Tool
5.1
Environment Variables
Configure environment variables for both the frontend (API URL) and backend (Firestore/Firebase credentials).
.env files, Deployment platform secrets
5.2
Frontend Deployment
Deploy the built React application using a free, static hosting provider (e.g., Vercel or Netlify).
Vercel/Netlify
5.3
Backend Deployment
Deploy the Node.js/Apollo Server to a free-tier application platform (e.g., Render or Railway). Configure the service to run the Node server and set up continuous deployment from Git.
Render/Railway
5.4
Final Connection
Update the frontend's Apollo Client to point to the live, publicly accessible URL of the deployed backend API.
Vercel/Netlify configuration
5.5
Final Test
Perform a full end-to-end test on the live deployed application, including read, write, and filtering operations.
Browser testing


