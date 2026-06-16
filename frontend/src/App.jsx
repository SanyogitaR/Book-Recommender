import { useState, useEffect } from "react";
import lamp from "./assets/lamp.png";
import API from "./services/api";
import BookCard from "./components/BookCard";
import "./index.css";

function App() {
  const [lampOn, setLampOn] = useState(false);
  const [popularBooks, setPopularBooks] = useState([]);
  const [searchBook, setSearchBook] = useState("");
  const [recommendedBooks, setRecommendedBooks] = useState([]);

  useEffect(() => {
    fetchPopularBooks();
  }, []);

  const fetchPopularBooks = async () => {
    try {
      const response = await API.get("/popular");
      setPopularBooks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async () => {
    try {
      const response = await API.post("/recommend", {
        book: searchBook
      });
      setRecommendedBooks(response.data);
      
      // Automatically scroll down to recommendations once they load
      setTimeout(() => {
        document.getElementById("recommendations-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);

    } catch (error) {
      console.log(error);
    }
  };

  // Smooth scroll handler function
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="app"
      style={{
        background: lampOn
          ? "radial-gradient(circle at 75% 20%, rgba(255,220,140,.25), #120804 45%)"
          : "#120804"
      }}
    >
      <aside
        className={
          lampOn
            ? "sidebar sidebar-lit"
            : "sidebar"
        }
      >
        <div className="logo">
          책메이트
          <p>Chaekmate</p>
        </div>

        <nav>
          <div className="menu-item" onClick={() => scrollToSection("popular-section")}>
            Popular Books
          </div>
          <div className="menu-item" onClick={() => scrollToSection("recommendations-section")}>
            Recommendations
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <section
          className={
            lampOn
              ? "hero hero-lit"
              : "hero"
          }
        >
          <div>
            <h1>Find Your Next Story</h1>
            <p>Welcome to your personal digital library.</p>

            <div className="search-box">
              <input
                type="text"
                placeholder="Search for a book..."
                value={searchBook}
                onChange={(e) => setSearchBook(e.target.value)}
                className={lampOn ? "search-lit" : ""}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()} // Pressing enter searches too!
              />
              <button className="search-btn" onClick={handleSearch}>
                Search
              </button>
            </div>
          </div>

          <div className="lamp-section">
            <img
              src={lamp}
              alt="Lamp"
              className={
                lampOn
                  ? "lamp-image lamp-on"
                  : "lamp-image"
              }
              onClick={() => setLampOn(!lampOn)}
            />
          </div>
        </section>

        {/* Added ID for scrolling */}
        <section className="section" id="popular-section">
          <h2>Popular Books</h2>
          <div className="book-row">
            {popularBooks.slice(0, 10).map((book, index) => (
              <BookCard key={index} book={book} lampOn={lampOn} />
            ))}
          </div>
        </section>

        {/* Added ID for scrolling */}
        <section className="section" id="recommendations-section">
          <h2>Recommendations</h2>
          
          {recommendedBooks.length > 0 ? (
            <div className="book-row">
              {recommendedBooks.map((book, index) => (
                <BookCard key={index} book={book} lampOn={lampOn} />
              ))}
            </div>
          ) : (
            <p style={{ opacity: 0.6, fontSize: '14px', fontStyle: 'italic', marginTop: '10px' }}>
              {searchBook ? "No recommendations found. Try checking the spelling or searching another title!" : "Search for a book above to generate tailored recommendations."}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;