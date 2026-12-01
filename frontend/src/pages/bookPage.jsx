import { useState, useEffect } from "react";
import BookCard from "../pages/bookCard";
import BookDetails from "../pages/bookDetails";

//function for retrieving book years for sorting
function getYear(book) {
	return new Date(book.publication_date).getFullYear();
}

function BookPage(props) {
	
	const [books, setBooks] = useState([]);
	const [selectedBook, setSelectedBook] = useState(null);
	const [genre, setGenre] = useState("all");
	const [rating, setRating] = useState(0);
	const [sortBy, setSortBy] = useState("title");

	useEffect(() => {
		fetch("http://localhost:3000/books")
			.then((response) => response.json())
			.then((data) => setBooks(data));
	}, []);

	//build list of genres for filtering
	const genres = [];
	for (const book of books) {
		if (!genres.includes(book.genre)) {
			genres.push(book.genre)
		}
	}
	//put genres in alphabetical order
	genres.sort()

	const userSearch = props.searchTerm.toLowerCase();
	const bookList = books
		.filter((book) => book.title.toLowerCase().includes(userSearch) || book.author.toLowerCase().includes(userSearch))
		.filter((book) => genre === "all" || book.genre === genre)
		.filter((book) => rating === 0 || Math.floor(book.average_rating) === rating)
		.sort((bookOne, bookTwo) => {
			//alpha order for title
			if (sortBy === "title") {
				return bookOne.title.localeCompare(bookTwo.title);
			}
			//alpha order for author
			if (sortBy === "author") {
				return bookOne.author.localeCompare(bookTwo.author);
			}
			//year asc order
			if (sortBy === "yearAsc") {
				return getYear(bookOne) - getYear(bookTwo);
			}
			//year desc order
			return getYear(otherBook) - getYear(bookOne);
		})

	return (
    
    <div className="bookPage">
    	<button onClick={props.onReturnLanding}>Return to landing page</button>

    <div className = "bookFilters">

		<select value={genre} onChange={(event) => setGenre(event.target.value)}>
			<option value="all">All genres</option>
				{genres.map((g) => (
					<option key={g} value={g}>{g}</option>
				))}
		</select>

		<select value = {rating} onChange={(event) => setRating(Number(event.target.value))}>
			<option value={0}>By Average Rating</option>
			<option value={1}>1 star ratings</option>
			<option value={2}>2 star ratings</option>
			<option value={3}>3 star ratings</option>
			<option value={4}>4 star ratings</option>
			<option value={5}>5 star ratings</option>
		</select>

		<select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
			<option value="title">Alphabetically by Title</option>
			<option value="author">Alphabetically by Author</option>
			<option value = "yearAsc">Ascending Order by Year</option>
			<option value = "yearDesc">Descending Order by Year</option>
		</select>

	</div>

    <div className="bookShelf">
    	{bookList.map((book) => (
    		<BookCard
    			key = {book.id}
    			book = {book}
    			onSelectBook = {()=> setSelectedBook(book)}/>
    	))} </div>

	{selectedBook && (
		<BookDetails
			book = {selectedBook}
			onClose = {() => setSelectedBook(null)}/>
		)} </div>
);
}

export default BookPage; 
