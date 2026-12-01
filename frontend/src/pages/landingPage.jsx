import { useState, useEffect } from "react";

function LandingPage(props) {

	const[search, setSearch] = useState("");
	const[books, setBooks] = useState([]);

	//needed for searching suggestions
	useEffect(() => {fetch("http://localhost:3000/books").then((response) => response.json()).then((data) => setBooks(data))}, []);

	const suggestions = [];
	for (const book of books) {
		if (!suggestions.includes(book.title)) {
		suggestions.push(book.title);
		}

		if (!suggestions.includes(book.author)) {
			suggestions.push(book.author);
		}
	}

	return (
		<div className = "landingPage">
			<h1>Fae Tomes</h1>
			<p>The bookstore for all of your reading desires</p>

			<div className = "landingSearchBar">
				<input type = "text" placeholder="Search for your next read" list="searchSuggestions" value = {search} onChange = {(event) => setSearch(event.target.value)}/>
				<datalist id= "searchSuggestions">
					{suggestions.map((suggestion) => (
					<option key={suggestion} value={suggestion} />
				))}
				</datalist>

				<button onClick = {() => props.onSearchBooks(search)}>Search</button>
			</div>

			<button onClick={props.onBrowseBooks}>Or, Browse the Shelves</button>
		</div>
	);
}

export default LandingPage; 
