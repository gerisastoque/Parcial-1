import React from 'react'

const BookCard = ({book, onAddBook}) => {
  return (
    <>
    <div>
        <h1>{book.title}</h1>
        <h2>{book.author_name}</h2>
        <h3>{book.first_publish_year}</h3>
        <div>
            <button onClick={onAddBook}>Add</button>
        </div>
    </div>

    </>
  )
}
export default BookCard
