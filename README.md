# TaskHub Frontend

React-based frontend for the TaskHub application.

## Features
- List, add, complete, and delete tasks.
- Displays the backend instance hostname serving the request.
- Connects to backend API via environment variables.

## Prerequisites
- Node.js 18+
- npm

## Environment Variables
Create a `.env` file in the root directory with the following variable:
- `VITE_API_URL`: The base URL of the backend API (e.g., http://localhost:3000).

## Local Development

1. Install dependencies:
   ```bash
   npm install
