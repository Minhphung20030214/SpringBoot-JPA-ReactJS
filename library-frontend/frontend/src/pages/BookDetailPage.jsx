import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookById } from "../api/bookApi";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80";

function BookDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await getBookById(id);
        setBook(response.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Khong the tai chi tiet sach.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return <div className="empty-state">Dang tai chi tiet sach...</div>;
  }

  if (error) {
    return <div className="alert-panel alert-danger">{error}</div>;
  }

  return (
    <div className="page-shell">
      <section className="detail-layout">
        <div className="detail-cover card-panel">
          <img alt={book.title} src={book.imageUrl || FALLBACK_IMAGE} />
        </div>

        <div className="detail-content card-panel">
          <span className="eyebrow">{book.category || "Book Profile"}</span>
          <h1>{book.title}</h1>
          <p className="detail-author">{book.author}</p>

          <div className="detail-stats">
            <div>
              <strong>{book.publishedYear}</strong>
              <span>Nam xuat ban</span>
            </div>
            <div>
              <strong>{book.quantity}</strong>
              <span>So luong</span>
            </div>
            <div>
              <strong>{book.publisher || "N/A"}</strong>
              <span>Nha xuat ban</span>
            </div>
          </div>

          <div className="detail-description">
            <h2>Mo ta</h2>
            <p>{book.description || "Chua co mo ta cho dau sach nay."}</p>
          </div>

          <div className="detail-actions">
            <Link className="btn btn-dark" to={`/edit/${book.id}`}>
              Chinh sua
            </Link>
            <Link className="btn btn-outline-dark" to="/">
              Quay lai danh sach
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BookDetailPage;
