import { useState, useEffect } from "react";

function BookDetails(props) {

	//const to store book reviews from the database
	const [reviews, setReviews] = useState([]);
	useEffect(() => {fetch(`http://localhost:3000/books/${props.book.id}/reviews`).then((response) => response.json()).then((data) => setReviews(data))}, [props.book.id]);

	const date = new Date(props.book.publication_date).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric"
	});

	return (
		<div className="details" onClick={props.onClose}>
			<div className = "detailsPanel" onClick={(event) => event.stopPropagation()}>
				<button className = "closePanel" onClick = {props.onClose}>close</button>
				<img src = {props.book.cover_image} alt = {props.book.title}/>

				<div className = "detailsInfo">
					<h2>{props.book.title}</h2>
					<p className="author">Written by: {props.book.author}</p>
					<p className="genre"> Genre: {props.book.genre} </p>
					<p className="publication"> Published: {date} </p>
					<p className="description">Description: {props.book.description}</p>
					<p className="reviewsTitle">Reviews:</p> {reviews.length === 0 && 
					<p className="noReviews">No reviews yet.</p>} {reviews.map((r) => (
						<div key={r.id} className="review">
							<p className="reviewRating">Rating: {r.rating} / 5</p>
							<p className="reviewText">Review: {r.review}</p>
						</div>
						))}
				</div>
			</div>
		</div>
	);
}

export default BookDetails;
