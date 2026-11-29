import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// connect to bookstore database
const db = new pg.Client({
    host: "localhost",
    database: "online_bookstore",
    port: 5432,
});

db.connect();

// check backend is running
app.get("/", (req, res) => {
    res.send("Online Bookstore backend is running!");
});

// get all books with their average ratings
app.get("/books", async (req, res) => {
    try {
        const result = await db.query(`
    SELECT books.*, COALESCE(AVG(reviews.rating), 0)::float AS average_rating
    FROM books
    LEFT JOIN reviews ON books.id = reviews.book_id
    GROUP BY books.id
    ORDER BY books.id
`);
        res.json(result.rows);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error getting books");
    }
});

// get one book from database
app.get("/books/:id", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM books WHERE id = $1", [req.params.id]);

        if (result.rows.length === 0) {
            res.status(404).send("Book not found");
        } else {
            res.json(result.rows[0]);
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Error getting book");
    }
});

// get all reviews for a specific book
app.get("/books/:id/reviews", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM reviews WHERE book_id = $1", [req.params.id]);

        res.json(result.rows);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error getting reviews");
    }
});

// save a review and rating to the database
app.post("/books/:id/reviews", async (req, res) => {
    const bookId = req.params.id;
    const { review, rating } = req.body;

    try {
        const result = await db.query("INSERT INTO reviews (book_id, review, rating) VALUES ($1, $2, $3) RETURNING *", [
            bookId,
            review,
            rating,
        ]);

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error saving review");
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
