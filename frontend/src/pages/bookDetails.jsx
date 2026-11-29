import ReviewForm from "./reviewForm";
import { useState, useEffect } from "react";

function BookDetails(props) {
    const [reviews, setReviews] = useState([]);
	
    // Get reviews for the selected book
    function getReviews() {
        fetch(`http://localhost:3000/books/${props.book.id}/reviews`)
            .then((response) => response.json())
            .then((data) => setReviews(data));
    }

    useEffect(() => {
        getReviews();
    }, [props.book.id]);

    // Calculate the average rating
    let averageRating = 0;

    if (reviews.length > 0) {
        let total = 0;

        for (let i = 0; i < reviews.length; i++) {
            total += reviews[i].rating;
        }

        averageRating = total / reviews.length;
    }

    const date = new Date(props.book.publication_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

        return (
        <div className="details" onClick={props.onClose}>
            <div className="detailsPanel" onClick={(event) => event.stopPropagation()}>
                <button className="closePanel" onClick={props.onClose}>
                    Close
                </button>

                <img src={props.book.cover_image} alt={props.book.title} />

                <div className="detailsInfo">
                    <h2>{props.book.title}</h2>
                    <p className="author">Written by: {props.book.author}</p>
                    <p className="genre">Genre: {props.book.genre}</p>
                    <p className="publication">Published: {date}</p>

                    <p>
                        Average Rating: {reviews.length > 0
                            ? averageRating.toFixed(1) + "/5 ★"
                            : "No ratings yet"}
                    </p>

                    <p className="description">
                        Description: {props.book.description}
                    </p>

                    <ReviewForm
                        bookId={props.book.id}
                        onReviewSubmitted={getReviews}
                    />

                    <div className="bookReviews">
                        <h3>Current Reviews</h3>

                        {reviews.length === 0 && <p>No reviews yet.</p>}

                        {reviews.map((review) => (
                            <div className="savedReview" key={review.id}>
                                <p>
                                    {"★".repeat(review.rating)}
                                    {"☆".repeat(5 - review.rating)}
                                </p>
                                <p>{review.review}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookDetails;