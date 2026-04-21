import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { createBook } from "../api/bookApi";

function AddBookPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setServerErrors({});

    try {
      await createBook(data);
      window.alert("Them sach thanh cong");
      navigate("/");
    } catch (error) {
      const responseData = error.response?.data;

      if (responseData && typeof responseData === "object" && !responseData.message) {
        setServerErrors(responseData);
      } else {
        window.alert(responseData?.message || "Them sach that bai");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <section className="page-heading">
        <span className="eyebrow">Create</span>
        <h1>Them dau sach moi</h1>
        <p>Nhap day du thong tin, tai anh bia sach va luu tru chuan chi trong mot buoc.</p>
      </section>

      <BookForm
        onSubmit={handleSubmit}
        serverErrors={serverErrors}
        submitText="Them sach"
        submitting={submitting}
      />
    </div>
  );
}

export default AddBookPage;
