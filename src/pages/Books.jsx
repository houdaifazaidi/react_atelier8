import { Link } from 'react-router-dom';

function Books() {
  const books = [
    { id: 1, title: 'React Basics', genre: 'technology' },
    { id: 2, title: 'JavaScript Essentials', genre: 'technology' },
    { id: 3, title: 'Cooking Made Easy', genre: 'lifestyle' },
  ];

  return (
    <div>
      <h1 className="mb-4">Book List</h1>

      <div className="row g-3">
        {books.map((book) => (
          <div className="col-sm-6 col-md-4" key={book.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text text-muted">Genre: {book.genre}</p>
                <div className="mt-auto">
                  <Link to={`/books/${book.genre}/${book.id}`} className="btn btn-primary btn-sm">View details</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;