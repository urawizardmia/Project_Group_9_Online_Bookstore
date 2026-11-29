import { useState } from "react";

function ReviewForm(props) {
    const [review, setReview] = useState("");
    const [rating, setRating] = useState(0);

    // Submit review and rating to the backend
    async function submitReview(event) {
        event.preventDefault();

        if (rating === 0) {
            alert("Please select a star rating.");
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/books/${props.bookId}/reviews`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ review, rating }),
            });

            if (response.ok) {
                setReview("");
                setRating(0);
                props.onReviewSubmitted();
            } else {
                alert("Error submitting review.");
            }
        } catch (error) {
            console.log(error);
            alert("Error submitting review.");
        }
    }

    return (
        <div className="reviewForm">
            <h3>Write a Review</h3>

            <form onSubmit={submitReview}>
                <p>Your Review:</p>

                <textarea
                    placeholder="Write your review here..."
                    value={review}
                    onChange={(event) => setReview(event.target.value)}
                    required
                />

                <p>Your Rating:</p>

                <div className="stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => setRating(star)}>
                            {star <= rating ? "★" : "☆"}
                        </button>
                    ))}
                </div>

                <button type="submit">Submit Review</button>
            </form>
        </div>
    );
}

export default ReviewForm;
