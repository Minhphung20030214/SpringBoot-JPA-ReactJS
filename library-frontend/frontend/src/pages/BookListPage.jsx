import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import { deleteBook, getBooks } from "../api/bookApi";

function BookListPage() {
  const [books, setBooks] = useState([]);
  const [keywordInput, setKeywordInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(6);
  const [sortBy, setSortBy] = useState("title");
  const [sortDir, setSortDir] = useState("asc");
  const [pageInfo, setPageInfo] = useState({
    totalPages: 0,
    totalElements: 0,
    number: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getBooks({
          keyword,
          page,
          size,
          sortBy,
          sortDir,
        });

        setBooks(response.data.content);
        setPageInfo({
          totalPages: response.data.totalPages,
          totalElements: response.data.totalElements,
          number: response.data.number,
        });
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Khong the tai danh sach sach. Vui long thu lai."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [keyword, page, size, sortBy, sortDir, reloadToken]);

  const handleSearch = () => {
    setPage(0);
    setKeyword(keywordInput.trim());
  };

  const handleRefresh = () => {
    setKeywordInput("");
    setKeyword("");
    setPage(0);
    setSortBy("title");
    setSortDir("asc");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Ban co chac chan muon xoa sach nay?");
    if (!confirmed) {
      return;
    }

    try {
      await deleteBook(id);
      if (books.length === 1 && page > 0) {
        setPage((prev) => prev - 1);
      } else {
        setReloadToken((prev) => prev + 1);
      }
    } catch (requestError) {
      window.alert(
        requestError.response?.data?.message || "Xoa sach that bai. Vui long thu lai."
      );
    }
  };

  const pages = Array.from({ length: pageInfo.totalPages }, (_, index) => index);

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Library Dashboard</span>
          <h1>Quan ly kho sach thong minh, de nhin va chuyen nghiep</h1>
          <p>
            Tim kiem nhanh, phan trang ro rang, sap xep linh hoat va quan ly anh bia
            sach trong cung mot giao dien.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <strong>{pageInfo.totalElements}</strong>
            <span>Dau sach</span>
          </div>
          <div className="stat-card">
            <strong>{pageInfo.totalPages}</strong>
            <span>Trang du lieu</span>
          </div>
          <div className="stat-card">
            <strong>{sortBy === "title" ? "Ten sach" : "Nam XB"}</strong>
            <span>Tieu chi sap xep</span>
          </div>
        </div>
      </section>

      <section className="card-panel toolbar-panel">
        <div className="toolbar-main">
          <div className="search-box">
            <input
              onChange={(event) => setKeywordInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSearch();
                }
              }}
              placeholder="Tim theo ten sach, tac gia, the loai..."
              value={keywordInput}
            />
            <button className="btn btn-dark" onClick={handleSearch} type="button">
              Tim kiem
            </button>
          </div>

          <div className="toolbar-actions">
            <Link className="btn btn-accent" to="/add">
              Them dau sach
            </Link>
            <button className="btn btn-outline-dark" onClick={handleRefresh} type="button">
              Dat lai
            </button>
          </div>
        </div>

        <div className="toolbar-filters">
          <label>
            Sap xep theo
            <select onChange={(event) => setSortBy(event.target.value)} value={sortBy}>
              <option value="title">Ten sach</option>
              <option value="publishedYear">Nam xuat ban</option>
              <option value="author">Tac gia</option>
              <option value="quantity">So luong</option>
            </select>
          </label>

          <label>
            Thu tu
            <select onChange={(event) => setSortDir(event.target.value)} value={sortDir}>
              <option value="asc">Tang dan</option>
              <option value="desc">Giam dan</option>
            </select>
          </label>

          <label>
            Moi trang
            <select
              onChange={(event) => {
                setPage(0);
                setSize(Number(event.target.value));
              }}
              value={size}
            >
              <option value="6">6</option>
              <option value="9">9</option>
              <option value="12">12</option>
            </select>
          </label>
        </div>
      </section>

      {error && <div className="alert-panel alert-danger">{error}</div>}

      {loading ? (
        <div className="empty-state">Dang tai du lieu...</div>
      ) : books.length === 0 ? (
        <div className="empty-state">Chua co du lieu phu hop voi bo loc hien tai.</div>
      ) : (
        <>
          <section className="book-grid">
            {books.map((book) => (
              <BookCard book={book} key={book.id} onDelete={handleDelete} />
            ))}
          </section>

          <section className="pagination-panel">
            <button
              className="btn btn-outline-dark"
              disabled={page === 0}
              onClick={() => setPage((prev) => prev - 1)}
              type="button"
            >
              Trang truoc
            </button>

            <div className="page-list">
              {pages.map((pageIndex) => (
                <button
                  className={`page-pill${pageIndex === pageInfo.number ? " active" : ""}`}
                  key={pageIndex}
                  onClick={() => setPage(pageIndex)}
                  type="button"
                >
                  {pageIndex + 1}
                </button>
              ))}
            </div>

            <button
              className="btn btn-outline-dark"
              disabled={page >= pageInfo.totalPages - 1 || pageInfo.totalPages === 0}
              onClick={() => setPage((prev) => prev + 1)}
              type="button"
            >
              Trang sau
            </button>
          </section>
        </>
      )}
    </div>
  );
}

export default BookListPage;
