
import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

function NotFound() {
  return (
    <div className="not-found-page">
      <SearchX size={64} />
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={17} /> Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
