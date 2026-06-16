function BookCard({ book, lampOn }) {
  return (
    <div
      className={
        lampOn
          ? "book-card book-lit"
          : "book-card"
      }
    >
      <img
        src={book.image}
        alt={book.title}
      />

      <h4>{book.title}</h4>
      <p>{book.author}</p>
      
      {/* Dynamic Rating badge: displays only if the backend sends a rating */}
      {book.rating !== undefined && (
        <div style={{ 
          marginTop: 'auto', 
          fontSize: '12px', 
          color: '#d8a15d',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          ★ {book.rating}
        </div>
      )}
    </div>
  );
}

export default BookCard;