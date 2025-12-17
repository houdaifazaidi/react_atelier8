import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="text-center py-5">
      <h1 className="display-5">Welcome to Book Explorer</h1>
      <p className="lead text-muted">Explore a variety of fascinating books.</p>
      <Link to="/books" className="btn btn-primary btn-lg mt-3">Browse Books</Link>
    </div>
  );
}

export default Home;