
# Damdi As — Recipe Website

## Project Description

Damdi As is a full-stack recipe website designed
to help users discover recipes, find cooking ideas,
save favourite dishes and share their own recipes.

The website uses a PostgreSQL database and
a Node.js Express backend.

## Technologies

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API
- LocalStorage

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv

## Main Features

- Browse recipes from the database
- Search recipes by name
- Filter recipes by category
- Sort recipes by name and cooking time
- Save favourite recipes
- View recipe details in a modal window
- Submit personal recipes
- Client-side and server-side validation
- Dark and light themes
- Responsive design
- Loading and error messages
- Admin panel

## Project Structure

    damdi-as/
    ├── database/
    │   ├── schema.sql
    │   └── seed.sql
    ├── public/
    │   ├── css/
    │   │   ├── styles.css
    │   │   └── admin.css
    │   ├── js/
    │   │   ├── common.js
    │   │   ├── recipes.js
    │   │   ├── favourites.js
    │   │   ├── share.js
    │   │   └── admin.js
    │   ├── index.html
    │   ├── recipes.html
    │   ├── details.html
    │   ├── healthy.html
    │   ├── share.html
    │   └── admin.html
    ├── db.js
    ├── server.js
    ├── .env
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── README.md

## Database

The PostgreSQL database is called damdi_as.

The database contains two tables.

### recipes

| Column | Data Type |
|---|---|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR(100) |
| category | VARCHAR(30) |
| time | INTEGER |
| level | VARCHAR(20) |
| image | TEXT |
| text | TEXT |
| link | TEXT |

### submissions

| Column | Data Type |
|---|---|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR(100) |
| category | VARCHAR(30) |
| time | INTEGER |
| ingredients | TEXT |
| instructions | TEXT |
| author | VARCHAR(100) |
| email | VARCHAR(150) |
| created_at | TIMESTAMP |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/recipes | Get all recipes |
| POST | /api/recipes | Add a new recipe |
| DELETE | /api/recipes/:id | Delete a recipe |
| POST | /api/submissions | Submit a recipe |
| GET | /api/submissions | Get all submissions |

## HTTP Status Code
- 200 OK
- 201 Created
- 204 No Content
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

## Installation and Setup

### 1. Install dependencies

    npm install

### 2. Create the database

Open pgAdmin 4 and create a database named:

    damdi_as

### 3. Create database tables

Open Query Tool and execute database/schema.sql.

### 4. Insert initial data

Execute database/seed.sql once to insert 10 recipes.

### 5. Configure environment variables

Create a .env file using .env.example.

    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=postgres
    DB_PASSWORD=your_password
    DB_NAME=damdi_as
    PORT=3000

Replace your_password with your PostgreSQL password.

### 6. Start the server

    node server.js

### 7. Open the website

http://localhost:3000

## Admin Panel

http://localhost:3000/admin.html

The administrator can:

- View all recipes
- Add new recipes
- Delete recipes
- View user submissions
- View recipe and submission counts

## Security

- Environment variables for database credentials
- Parameterized SQL queries
- Server-side validation
- Client-side validation
- Safe DOM manipulation using textContent
- Error handling with try/catch
- Sensitive files excluded using .gitignore

## Limitations

- The project is intended for local educational use.
- Admin authentication is not implemented.
- Favourites are stored in browser localStorage.
- Recipe images depend on external image URLs.

## Team Members

1.Ansagan Amangeldiyeva
2.Karakat Almasova
3.Oralbek Zhanaru
4.Bekmambetova Alina
5.Dildabek Balsezim

Person	Files
Balsezim -	server.js, db.js, .env.example, .gitignore, package.json
Karakat -	schema.sql, seed.sql, pgAdmin
Ansağan	- recipes.js — part involving the new Fetch API
Alina - share.html, share.js — part involving backend integration
Janaru - admin.html, admin.js, admin.css, README.md

## Midterm Feedback and Improvements

No specific corrective feedback was provided by
the instructor during the Midterm assessments.

However, our team independently identified areas
for improvement and implemented the following
changes for the Final Assessment.

| Previous Version | Improvement | Status |
| Static recipe data | Connected recipes to PostgreSQL | Completed |
| No backend server | Implemented Node.js and Express | Completed |
| No REST API | Implemented five API endpoints | Completed |
| Recipe form without database storage | Connected the form to PostgreSQL | Completed |
| Client-side validation only | Added server-side validation | Completed |
| No recipe management system | Created an admin panel | Completed |
| No database error handling | Added try/catch and HTTP status codes | Completed |
| Dark mode table contrast issue | Improved table background and text colors | Updated |
| Long mobile footer | Redesigned the footer using CSS Grid | Updated |
| No loading indicators | Added loading and error messages | Completed |
| No database configuration | Added .env and .env.example | Completed |

## Conclusion

Damdi As demonstrates the integration of frontend,
backend and database technologies in a functional
full-stack web application.

## Year -2026
