Employee Directory — Full Stack App
* Overview

A simple Full Stack Employee Directory built with NestJS + Prisma (SQLite) for the backend and Next.js (TypeScript) for the frontend.

* Features:

Display employee list

Search, filter, and pagination

CRUD operations (Create, Update, Delete)

Form validation

* Tech Stack

Backend: NestJS, Prisma, SQLite, Class-Validator

Frontend: Next.js (TypeScript), CSS, Framer Motion, React Hook Form

Language: TypeScript

* Getting Started

1. Clone the repository
git clone https://github.com/husseinhmede1/Employee-Directory.git

cd Employee-Directory

2. Backend Setup

Go to the backend folder:

cd api


- Install dependencies:

npm install


- Initialize Prisma + SQLite:

npx prisma migrate dev --name init
npx prisma generate


- Seed database:

npm run seed


- Start the backend server:

npm run start:dev


- The API will run at:
 http://localhost:3001/employees

3. Frontend Setup

Open a new terminal and go to the frontend folder:

cd employee-frontend


- Install dependencies:

npm install


- Run the development server:

npm run dev


- The frontend will run at:
 http://localhost:3000

* API Endpoints

GET /employees — List employees (with search, filter, pagination)

GET /employees/:id — Get employee by ID

POST /employees — Create new employee

PATCH /employees/:id — Update employee

DELETE /employees/:id — Delete employee

* Notes

Backend runs on port 3001

Frontend runs on port 3000