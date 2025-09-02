import React from 'react'
import BookCard from './BookCard'


const BooksList = ({ books,onAddBook }) => {

    return (
        <>
            {books.map((book,i) =>
                <BookCard book={book} key={i} onAddBook={onAddBook} />)}
        </>
    )
}

export default BooksList