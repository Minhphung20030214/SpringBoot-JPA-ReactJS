import { Link } from "react-router-dom";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80";

function BookCard({ book, onDelete }) {
  return (
    <article className="book-card">
      <div className="book-card-cover">
        <img src={book.imageUrl || FALLBACK_IMAGE} alt={book.title} />
      </div>

      <div className="book-card-body">
        <div className="book-card-tags">
          <span className="pill">{book.category || "Chua phan loai"}</span>
          <span className="pill pill-soft">{book.publishedYear}</span>
        </div>

        <h3>{book.title}</h3>
        <p className="book-card-author">{book.author}</p>

        <dl className="book-meta">
          <div>
            <dt>Nha xuat ban</dt>
            <dd>{book.publisher || "Dang cap nhat"}</dd>
          </div>
          <div>
            <dt>So luong</dt>
            <dd>{book.quantity}</dd>
          </div>
        </dl>

        <p className="book-description">
          {book.description || "Chua co mo ta cho dau sach nay."}
        </p>

        <div className="book-card-actions">
          <Link className="btn btn-dark" to={`/books/${book.id}`}>
            Chi tiet
          </Link>
          <Link className="btn btn-outline-dark" to={`/edit/${book.id}`}>
            Chinh sua
          </Link>
          <button className="btn btn-outline-danger" onClick={() => onDelete(book.id)} type="button">
            Xoa
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
