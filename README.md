# Project: Node.js Authentication API with MongoDB (Part 1)

A lightweight RESTful API built with Express and MongoDB to handle secure user registration with password hashing.

## Prerequisites

- Node.js (v24 or higher)
- Local MongoDB instance running on port 27017

## Installation & Setup

1. Clone or extract the project folder.
2. Install the required dependencies:
   `npm install`

3. Configure environment variables:
   - Copy the `.env.example` file and rename it to `.env`
   - Adjust the `MONGODB_URI` if your local database configuration differs.

## Running the Application

Start the development server:
`npm run dev`

The server will initialize the connection to MongoDB and start listening on http://localhost:3333

## API Endpoints

- POST /auth/register — Registers a new user. Expects a JSON body with `username` and `password`. Passwords are encrypted using bcrypt before insertion.
- POST /auth/login — User login endpoint (Stub).
- GET /posts — Retrieves posts (Stub).
- POST /posts — Creates a new post (Stub).
