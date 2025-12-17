import { useParams } from 'react-router-dom';

function BookDetails() {
  const { genre, id } = useParams();

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="card-title">Book Details</h1>
          <p className="card-text"><strong>Genre:</strong> {genre}</p>
          <p className="card-text"><strong>Book ID:</strong> {id}</p>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;