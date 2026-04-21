import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";
import { getBookById, updateBook } from "../api/bookApi";

function EditBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await getBookById(id);
        setBook(response.data);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message || "Khong the tai thong tin sach can chinh sua."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setServerErrors({});

    try {
      await updateBook(id, data);
      window.alert("Cap nhat sach thanh cong");
      navigate(`/books/${id}`);
    } catch (requestError) {
      const responseData = requestError.response?.data;

      if (responseData && typeof responseData === "object" && !responseData.message) {
        setServerErrors(responseData);
      } else {
        window.alert(responseData?.message || "Cap nhat sach that bai");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="empty-state">Dang tai thong tin sach...</div>;
  }

  if (error) {
    return <div className="alert-panel alert-danger">{error}</div>;
  }

  return (
    <div className="page-shell">
      <section className="page-heading">
        <span className="eyebrow">Update</span>
        <h1>Chinh sua dau sach</h1>
        <p>Cap nhat metadata, doi anh bia hoac dieu chinh so luong ton kho nhanh gon.</p>
      </section>

      <BookForm
        initialData={book}
        onSubmit={handleSubmit}
        serverErrors={serverErrors}
        submitText="Luu thay doi"
        submitting={submitting}
      />
    </div>
  );
}

export default EditBookPage;
