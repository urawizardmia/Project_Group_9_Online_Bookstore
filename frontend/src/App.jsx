import { useState } from 'react'
import LandingPage from "./pages/landingPage"
import BookPage from "./pages/bookPage"
import './App.css'

function App() {
  const [page, setPage] = useState("landing")
  const [searchTerm, setSearchTerm] = useState("")

  //function for when you search for books
  function searching(text) {
    setSearchTerm(text)
    setPage("books")
  }

  //versus function for browsing
  function browsing() {
    setSearchTerm("")
    setPage("books")
  }

  if (page === "books") {
    return <BookPage searchTerm = {searchTerm} onReturnLanding = {() => setPage("landing")} />;
  }

  return <LandingPage onBrowseBooks = {browsing} onSearchBooks = {searching} />;

  }

export default App
