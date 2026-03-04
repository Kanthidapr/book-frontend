import './App.css';
import { useState, useEffect } from 'react';
function App() {
const [book, setBook] = useState([]);
useEffect(() => {
 
   const fetchData = async () => {
     try {
       const response = await fetch("https://orange-goldfish-5gxwrx7vxg49hpxvv-5000.app.github.dev/books");
       // check status
       if (!response.ok) {
         throw new Error(`HTTP error! Status: ${response.status}`);
       }
 
       const result = await response.json(); //Parse JSON
       setBook(result.books); // save data to state
     } catch (err) {
       console.log(err.message); //Save error message
     }finally {
      //setLoading(false); //stop loading
     }
   };
 
   fetchData();
}, []);
const bookList= book.map(b=>(
  <div key={b.id} className="book-card">
    <div className="book-image-container">
      <img src={b.image_url} alt={b.title} className="book-image" />
    </div>
    <div className="book-info">
      <h3 className="book-title">{b.title}</h3>
      <p className="book-author">{b.author}</p>
      <p className="book-price">${b.price}</p>
    </div>
  </div>
))

return (
  <div className="app-container">
    <header className="app-header">
      <div className="header-top">
        <h1 className="app-title">✨ Anime Ebook ✨</h1>
        <p className="header-subtitle">Discover Your Next Favorite Story</p>
      </div>
      <nav className="header-nav">
        <div className="categories">
          <a href="#action">Action</a>
          <a href="#romance">Romance</a>
          <a href="#fantasy">Fantasy</a>
          <a href="#mystery">Mystery</a>
          <a href="#sci-fi">Sci-Fi</a>
        </div>
        <div className="search-box-container">
          <input type="text" className="search-box" placeholder="Search books..." />
          <button className="search-btn">🔍</button>
        </div>
      </nav>
    </header>
    <div className="books-grid">
      {bookList}
    </div>
    <footer className="app-footer">
      <p>&copy; 2024 Anime Ebook. All rights reserved.</p>
      <p>Made with <span className="heart">❤️</span> for anime lovers</p>
    </footer>
  </div>
);
}
 
export default App;