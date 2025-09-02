import React from 'react'
import BookCard from './BookCard'

const ReadList = ({addBooks,onRemove}) => {
  return (
    <>
{addBooks.map((book)=> <BookCard key={book.docs.author_key} onRemove={onRemove} isAdd={false}/> )}
    </>
  )
}

export default ReadList