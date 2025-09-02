
import './App.css'
import BooksList from './components/BooksList';
import ReadList from './components/ReadList';
import Fetch from './hooks/fetch'
import { useState } from 'react';

function App() {

   const [search, setSearch] = useState('');
  const { books, error, loading } = Fetch();

  const [addBooks, setaddBooks] = useState([])
  const add = (newBook) => {
      setaddBooks([...addBooks, {...newBook, id: Date.now()}])
    }
  
  
  

  return (
    <>
    <label>
      <form>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Book"
        />
      </form>

      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}

    </label>
    <div>
      <BooksList books={books} onAddBook={add}/>
    </div>

    <div>
      <h1>YOUR LIST</h1>
    </div>
    <div>
  
    </div>
    
    </>
  )
}

export default App



















