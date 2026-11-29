# Online Bookstore

CS 312 Group Project

## Team Members
- Mia Gallo
- Annaliese Dedmore

## Project Description
An online bookstore where users can browse books, view book details, search for books, and leave reviews and ratings.

## Technologies
- React
- Node.js
- Express.js
- PostgreSQL

## Database Setup
1. Install PostgreSQL
2. Create a database named online_bookstore
3. Import database/online_bookstore.sql into the database

The database contains 60 sample books.

### Phase 2 Database Update

If you already set up the database during Phase 1, run the following SQL command in PostgreSQL:

```sql
CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    book_id INTEGER NOT NULL REFERENCES books(id),
    review TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5)
);
```

## Backend Setup
1. Open the backend folder in Terminal
2. Run npm install
3. Run node index.js

The backend runs at http://localhost:3000

## Frontend Setup
1. Open the frontend folder in Terminal
2. Run npm install
3. Run npm run dev

The frontend runs at http://localhost:5173

## API Routes
- GET /books - Returns all books and their average ratings
- GET /books/:id - Returns a single book
- GET /books/:id/reviews - Returns reviews for a specific book
- POST /books/:id/reviews - Saves a new review and rating

## Project Status

Phase 1:
- Database and sample books completed
- Backend setup and database connection completed
- Homepage, book listings, and book details completed
- Website navigation completed

Phase 2:
- Reviews database table created
- Review form and star rating selection completed
- Review submission connected to the backend
- Submitted reviews and average ratings displayed
- Book details and review popup completed
- Backend functionality tested